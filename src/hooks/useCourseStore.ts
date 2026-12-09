import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../firebase';
import {
  COURSE_MODULES,
  DEFAULT_FINAL_PROJECT_SLIDES,
} from '../data/courseData';
import type {
  FinalProjectRecord,
  ModuleProgressRecord,
  ShortcutProgressRecord,
} from '../types/course';
import { evaluateProjectRubric } from '../components/FinalProjectAndCertificate';

const STORAGE_KEY = 'aula_powerpoint_local_state_v1';

interface LocalState {
  darkMode: boolean;
  moduleProgress: Record<string, ModuleProgressRecord>;
  shortcutProgress: ShortcutProgressRecord;
  finalProject: FinalProjectRecord;
  liveNotes: Record<string, string>;
}

function getDefaultProgress(): Record<string, ModuleProgressRecord> {
  const map: Record<string, ModuleProgressRecord> = {};
  COURSE_MODULES.forEach((m) => {
    map[m.id] = {
      moduleId: m.id,
      videoWatched: false,
      practiceCompleted: false,
      quizScore: 0,
      quizPassed: false,
      attempts: 0,
    };
  });
  return map;
}

function getDefaultProject(studentName = ''): FinalProjectRecord {
  const rubric = evaluateProjectRubric(
    DEFAULT_FINAL_PROJECT_SLIDES,
    'Mi Proyecto Final en PowerPoint'
  );
  return {
    title: 'Mi Proyecto Final en PowerPoint',
    studentName,
    themeId: 'editorial-coral',
    slides: DEFAULT_FINAL_PROJECT_SLIDES,
    rubricScore: rubric.totalScore,
    status: 'draft',
    certificateCode: '',
  };
}

function loadLocalState(): LocalState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LocalState>;
      return {
        darkMode: Boolean(parsed.darkMode),
        moduleProgress: { ...getDefaultProgress(), ...(parsed.moduleProgress || {}) },
        shortcutProgress: parsed.shortcutProgress || {
          completedIds: [],
          bestStreak: 0,
          accuracy: 100,
        },
        finalProject: parsed.finalProject || getDefaultProject(),
        liveNotes: parsed.liveNotes || {},
      };
    }
  } catch {
    // ignore storage parse error
  }
  return {
    darkMode: false,
    moduleProgress: getDefaultProgress(),
    shortcutProgress: { completedIds: [], bestStreak: 0, accuracy: 100 },
    finalProject: getDefaultProject(),
    liveNotes: {},
  };
}

export function useCourseStore() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [state, setState] = useState<LocalState>(() => loadLocalState());

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.darkMode]);

  // Persist local cache whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  // Load user cloud data once authenticated
  useEffect(() => {
    if (!authReady || !user) return;
    let cancelled = false;

    const loadCloudData = async () => {
      const uid = user.uid;
      try {
        // 1. User Profile
        const userRef = doc(db, 'users', uid);
        const userSnap = await getDoc(userRef);
        let darkModeCloud: boolean | null = null;
        if (userSnap.exists()) {
          const data = userSnap.data();
          if (typeof data.darkMode === 'boolean') {
            darkModeCloud = data.darkMode;
          }
        } else {
          await setDoc(userRef, {
            uid,
            displayName: (user.displayName || 'Estudiante').slice(0, 120),
            email: (user.email || 'estudiante@aulapowerpoint.edu').slice(0, 200),
            darkMode: state.darkMode,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }

        // 2. Module Progress (bounded query)
        const progressPath = `users/${uid}/progress`;
        const progQuery = query(
          collection(db, progressPath),
          where('userId', '==', uid),
          limit(20)
        );
        const progSnap = await getDocs(progQuery);
        const cloudModules: Record<string, ModuleProgressRecord> = {};
        progSnap.forEach((d) => {
          const v = d.data();
          cloudModules[d.id] = {
            moduleId: d.id,
            videoWatched: Boolean(v.videoWatched),
            practiceCompleted: Boolean(v.practiceCompleted),
            quizScore: Number(v.quizScore || 0),
            quizPassed: Boolean(v.quizPassed),
            attempts: Number(v.attempts || 0),
          };
        });

        // 3. Shortcut Progress
        const scRef = doc(db, `users/${uid}/shortcuts`, 'summary');
        const scSnap = await getDoc(scRef);
        const cloudShortcuts: ShortcutProgressRecord | null = scSnap.exists()
          ? {
              completedIds: Array.isArray(scSnap.data().completedIds)
                ? scSnap.data().completedIds
                : [],
              bestStreak: Number(scSnap.data().bestStreak || 0),
              accuracy: Number(scSnap.data().accuracy ?? 100),
            }
          : null;

        // 4. Final Project
        const projRef = doc(db, `users/${uid}/projects`, 'final');
        const projSnap = await getDoc(projRef);
        const cloudProject: FinalProjectRecord | null = projSnap.exists()
          ? {
              title: String(projSnap.data().title || 'Mi Proyecto Final en PowerPoint'),
              studentName: String(projSnap.data().studentName || user.displayName || ''),
              themeId: String(projSnap.data().themeId || 'editorial-coral'),
              slides: Array.isArray(projSnap.data().slides)
                ? projSnap.data().slides
                : DEFAULT_FINAL_PROJECT_SLIDES,
              rubricScore: Number(projSnap.data().rubricScore || 0),
              status: projSnap.data().status === 'approved' ? 'approved' : 'draft',
              certificateCode: String(projSnap.data().certificateCode || ''),
            }
          : null;

        // 5. Live Class Notes (bounded query)
        const notesPath = `users/${uid}/notes`;
        const notesQuery = query(
          collection(db, notesPath),
          where('userId', '==', uid),
          limit(20)
        );
        const notesSnap = await getDocs(notesQuery);
        const cloudNotes: Record<string, string> = {};
        notesSnap.forEach((d) => {
          const v = d.data();
          if (typeof v.sessionId === 'string' && typeof v.content === 'string') {
            cloudNotes[v.sessionId] = v.content;
          }
        });

        if (!cancelled) {
          setState((prev) => ({
            darkMode: darkModeCloud !== null ? darkModeCloud : prev.darkMode,
            moduleProgress: { ...prev.moduleProgress, ...cloudModules },
            shortcutProgress: cloudShortcuts || prev.shortcutProgress,
            finalProject:
              cloudProject ||
              (prev.finalProject.studentName
                ? prev.finalProject
                : { ...prev.finalProject, studentName: user.displayName || '' }),
            liveNotes: { ...prev.liveNotes, ...cloudNotes },
          }));
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `users/${uid}`);
      }
    };

    loadCloudData();
    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  const toggleDarkMode = useCallback(async () => {
    const nextDark = !state.darkMode;
    setState((prev) => ({ ...prev, darkMode: nextDark }));

    if (user) {
      const path = `users/${user.uid}`;
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          darkMode: nextDark,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    }
  }, [state.darkMode, user]);

  const updateModuleProgress = useCallback(
    async (
      moduleId: string,
      patch: Partial<Omit<ModuleProgressRecord, 'moduleId'>>
    ) => {
      const current = state.moduleProgress[moduleId] || {
        moduleId,
        videoWatched: false,
        practiceCompleted: false,
        quizScore: 0,
        quizPassed: false,
        attempts: 0,
      };
      const updated: ModuleProgressRecord = {
        ...current,
        ...patch,
        quizScore: Math.max(current.quizScore, patch.quizScore ?? current.quizScore),
        quizPassed: current.quizPassed || Boolean(patch.quizPassed),
      };

      setState((prev) => ({
        ...prev,
        moduleProgress: { ...prev.moduleProgress, [moduleId]: updated },
      }));

      if (user) {
        const path = `users/${user.uid}/progress/${moduleId}`;
        try {
          await setDoc(doc(db, `users/${user.uid}/progress`, moduleId), {
            userId: user.uid,
            moduleId: moduleId.slice(0, 64),
            videoWatched: Boolean(updated.videoWatched),
            practiceCompleted: Boolean(updated.practiceCompleted),
            quizScore: Math.min(100, Math.max(0, Number(updated.quizScore))),
            quizPassed: Boolean(updated.quizPassed),
            attempts: Math.min(1000, Math.max(0, Number(updated.attempts))),
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }
      }
    },
    [state.moduleProgress, user]
  );

  const updateShortcutProgress = useCallback(
    async (next: ShortcutProgressRecord) => {
      const sanitized: ShortcutProgressRecord = {
        completedIds: next.completedIds.slice(0, 40),
        bestStreak: Math.min(500, Math.max(0, Math.round(next.bestStreak))),
        accuracy: Math.min(100, Math.max(0, Math.round(next.accuracy))),
      };
      setState((prev) => ({ ...prev, shortcutProgress: sanitized }));

      if (user) {
        const path = `users/${user.uid}/shortcuts/summary`;
        try {
          await setDoc(doc(db, `users/${user.uid}/shortcuts`, 'summary'), {
            userId: user.uid,
            completedIds: sanitized.completedIds,
            bestStreak: sanitized.bestStreak,
            accuracy: sanitized.accuracy,
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }
      }
    },
    [user]
  );

  const saveFinalProject = useCallback(
    async (next: FinalProjectRecord) => {
      const sanitizedSlides = next.slides.slice(0, 12).map((s) => ({
        ...s,
        title: s.title.slice(0, 90),
        subtitle: s.subtitle.slice(0, 120),
        accentNote: s.accentNote.slice(0, 80),
        bullets: s.bullets.slice(0, 6).map((b) => b.slice(0, 120)),
      }));

      const sanitized: FinalProjectRecord = {
        ...next,
        title: next.title.trim().slice(0, 140) || 'Mi Proyecto Final en PowerPoint',
        studentName: next.studentName.trim().slice(0, 120),
        themeId: next.themeId.slice(0, 40),
        slides: sanitizedSlides,
        rubricScore: Math.min(100, Math.max(0, Math.round(next.rubricScore))),
        certificateCode: next.certificateCode.slice(0, 40),
      };

      setState((prev) => ({ ...prev, finalProject: sanitized }));

      if (user) {
        const path = `users/${user.uid}/projects/final`;
        const ref = doc(db, `users/${user.uid}/projects`, 'final');
        try {
          const existing = await getDoc(ref);
          if (!existing.exists()) {
            await setDoc(ref, {
              userId: user.uid,
              title: sanitized.title,
              studentName: sanitized.studentName,
              themeId: sanitized.themeId,
              slidesCount: sanitized.slides.length,
              slides: sanitized.slides,
              rubricScore: sanitized.rubricScore,
              status: sanitized.status,
              certificateCode: sanitized.certificateCode,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          } else if (existing.data().status !== 'approved') {
            await updateDoc(ref, {
              title: sanitized.title,
              studentName: sanitized.studentName,
              themeId: sanitized.themeId,
              slidesCount: sanitized.slides.length,
              slides: sanitized.slides,
              rubricScore: sanitized.rubricScore,
              status: sanitized.status,
              certificateCode: sanitized.certificateCode,
              updatedAt: serverTimestamp(),
            });
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }
      }
    },
    [user]
  );

  const saveLiveNote = useCallback(
    async (sessionId: string, content: string) => {
      const cleanSessionId = sessionId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
      const cleanContent = content.slice(0, 2000);
      setState((prev) => ({
        ...prev,
        liveNotes: { ...prev.liveNotes, [cleanSessionId]: cleanContent },
      }));

      if (user) {
        const path = `users/${user.uid}/notes/${cleanSessionId}`;
        const ref = doc(db, `users/${user.uid}/notes`, cleanSessionId);
        try {
          const existing = await getDoc(ref);
          if (!existing.exists()) {
            await setDoc(ref, {
              userId: user.uid,
              sessionId: cleanSessionId,
              content: cleanContent,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          } else {
            await updateDoc(ref, {
              content: cleanContent,
              updatedAt: serverTimestamp(),
            });
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }
      }
    },
    [user]
  );

  const login = useCallback(async () => {
    setAuthLoading(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error('Auth error:', err);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setAuthLoading(true);
    try {
      await signOutUser();
    } finally {
      setAuthLoading(false);
    }
  }, []);

  return {
    user,
    authReady,
    authLoading,
    darkMode: state.darkMode,
    moduleProgress: state.moduleProgress,
    shortcutProgress: state.shortcutProgress,
    finalProject: state.finalProject,
    liveNotes: state.liveNotes,
    toggleDarkMode,
    updateModuleProgress,
    updateShortcutProgress,
    saveFinalProject,
    saveLiveNote,
    login,
    logout,
  };
}
