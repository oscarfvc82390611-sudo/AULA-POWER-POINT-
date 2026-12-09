/**
 * Payload-First Security Test Suite for AULA POWER POINT Firestore Rules.
 * Validates all 12 Dirty Dozen adversarial payloads against firestore.rules.
 */
import { assertFails, initializeTestEnvironment, type RulesTestEnvironment } from '@firebase/rules-unit-testing';
import { doc, getDoc, getDocs, setDoc, updateDoc, collection, serverTimestamp } from 'firebase/firestore';
import fs from 'fs';

let testEnv: RulesTestEnvironment;

export async function runDirtyDozenChecks() {
  testEnv = await initializeTestEnvironment({
    projectId: 'aula-powerpoint-security-test',
    firestore: {
      rules: fs.readFileSync('firestore.rules', 'utf8'),
    },
  });

  const userA = testEnv.authenticatedContext('userA', { email: 'a@test.com', email_verified: true });
  const userB = testEnv.authenticatedContext('userB', { email: 'b@test.com', email_verified: true });
  const unverified = testEnv.authenticatedContext('userA', { email: 'a@test.com', email_verified: false });

  // 1. Cross-user PII read
  await assertFails(getDoc(doc(userB.firestore(), 'users/userA')));
  // 2. Unverified email write
  await assertFails(
    setDoc(doc(unverified.firestore(), 'users/userA'), {
      uid: 'userA',
      displayName: 'User A',
      email: 'a@test.com',
      darkMode: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  );
  // 3. Shadow field injection
  await assertFails(
    setDoc(doc(userA.firestore(), 'users/userA'), {
      uid: 'userA',
      displayName: 'User A',
      email: 'a@test.com',
      darkMode: false,
      isAdmin: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  );
  // 4. UID spoofing on progress
  await assertFails(
    setDoc(doc(userA.firestore(), 'users/userA/progress/mod-1'), {
      userId: 'userB',
      moduleId: 'mod-1',
      videoWatched: true,
      practiceCompleted: true,
      quizScore: 100,
      quizPassed: true,
      attempts: 1,
      updatedAt: serverTimestamp(),
    })
  );
  // 5. Oversized note content
  await assertFails(
    setDoc(doc(userA.firestore(), 'users/userA/notes/live-1'), {
      userId: 'userA',
      sessionId: 'live-1',
      content: 'x'.repeat(2500),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  );
  // 6. Invalid document ID poisoning
  await assertFails(
    setDoc(doc(userA.firestore(), 'users/userA/progress/bad$id!'), {
      userId: 'userA',
      moduleId: 'bad$id!',
      videoWatched: true,
      practiceCompleted: true,
      quizScore: 80,
      quizPassed: true,
      attempts: 1,
      updatedAt: serverTimestamp(),
    })
  );
  // 7. Quiz score out of bounds
  await assertFails(
    setDoc(doc(userA.firestore(), 'users/userA/progress/mod-1'), {
      userId: 'userA',
      moduleId: 'mod-1',
      videoWatched: true,
      practiceCompleted: true,
      quizScore: 150,
      quizPassed: true,
      attempts: 1,
      updatedAt: serverTimestamp(),
    })
  );
  // 8. Forged client timestamp
  await assertFails(
    setDoc(doc(userA.firestore(), 'users/userA/progress/mod-1'), {
      userId: 'userA',
      moduleId: 'mod-1',
      videoWatched: true,
      practiceCompleted: true,
      quizScore: 90,
      quizPassed: true,
      attempts: 1,
      updatedAt: new Date('2020-01-01'),
    })
  );
  // 9. Terminal state bypass on approved final project
  await assertFails(
    updateDoc(doc(userA.firestore(), 'users/userA/projects/final'), {
      title: 'Tampered',
      updatedAt: serverTimestamp(),
    })
  );
  // 10. Array overflow / type poisoning
  await assertFails(
    setDoc(doc(userA.firestore(), 'users/userA/shortcuts/summary'), {
      userId: 'userA',
      completedIds: Array.from({ length: 45 }, (_, i) => `sc-${i}`),
      bestStreak: 5,
      accuracy: 95,
      updatedAt: serverTimestamp(),
    })
  );
  // 11. Unauthorized collection listing
  await assertFails(getDocs(collection(userB.firestore(), 'users')));
  // 12. Immutable field update
  await assertFails(
    updateDoc(doc(userA.firestore(), 'users/userA'), {
      email: 'spoof@test.com',
      updatedAt: serverTimestamp(),
    })
  );

  await testEnv.cleanup();
}
