import React, { useEffect, useState } from 'react';
import {
  Radio,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Save,
  Download,
  Calendar,
  CheckCircle2,
  UserCheck,
} from 'lucide-react';
import { ASSETS, DOWNLOADABLE_MATERIALS, LIVE_CLASS_SESSIONS } from '../data/courseData';
import { triggerMaterialDownload } from './GradebookDashboard';

interface LiveClassesViewProps {
  savedNotes: Record<string, string>;
  onSaveNote: (sessionId: string, content: string) => void;
}

export const LiveClassesView: React.FC<LiveClassesViewProps> = ({
  savedNotes,
  onSaveNote,
}) => {
  const [selectedSessionId, setSelectedSessionId] = useState(LIVE_CLASS_SESSIONS[0].id);
  const [slideIdx, setSlideIdx] = useState(0);
  const [streamPlaying, setStreamPlaying] = useState(false);
  const [joinedSessions, setJoinedSessions] = useState<string[]>([LIVE_CLASS_SESSIONS[0].id]);
  const [draftNote, setDraftNote] = useState(savedNotes[LIVE_CLASS_SESSIONS[0].id] || '');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  const session =
    LIVE_CLASS_SESSIONS.find((s) => s.id === selectedSessionId) || LIVE_CLASS_SESSIONS[0];

  useEffect(() => {
    setSlideIdx(0);
    setStreamPlaying(false);
    setDraftNote(savedNotes[selectedSessionId] || '');
    setNoteSavedToast(false);
  }, [selectedSessionId, savedNotes]);

  // Auto-advance teacher demo slides when live classroom is playing
  useEffect(() => {
    if (!streamPlaying) return;
    const timer = window.setInterval(() => {
      setSlideIdx((idx) => (idx + 1) % session.demoSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [streamPlaying, session.demoSlides.length]);

  const activeSlide = session.demoSlides[slideIdx] || session.demoSlides[0];
  const isJoined = joinedSessions.includes(session.id);

  const handleSave = () => {
    onSaveNote(session.id, draftNote.trim().slice(0, 2000));
    setNoteSavedToast(true);
    window.setTimeout(() => setNoteSavedToast(false), 2500);
  };

  return (
    <div className="space-y-8">
      {/* Main Live Stage + Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Live Classroom Stream Stage */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] overflow-hidden">
          <div className="relative aspect-video bg-slate-950 text-white overflow-hidden">
            <img
              src={ASSETS.liveClass}
              alt="Estudio de clases en vivo de AULA POWER POINT"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/30" />

            <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-2 font-semibold text-white">
                  <Radio className="h-4 w-4 text-[#E85D38]" />
                  <span>{session.status}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-300">{session.instructor}</span>
                </span>
                <span className="font-mono text-slate-300 tabular-nums">
                  Lámina {slideIdx + 1} / {session.demoSlides.length}
                </span>
              </div>

              {/* Synced Teacher Slide Overlay */}
              <div className="my-auto rounded-xl bg-slate-900/90 border border-white/15 p-5 sm:p-6 max-w-2xl">
                <p className="text-xs font-semibold text-[#E85D38]">
                  Pantalla compartida del docente
                </p>
                <h3 className="mt-1.5 font-display text-lg sm:text-2xl font-bold text-white">
                  {activeSlide.heading}
                </h3>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-200">
                  {activeSlide.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-xs bg-[#E85D38] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 pt-3 border-t border-white/10 text-xs font-medium text-amber-300">
                  Idea clave: {activeSlide.highlight}
                </p>
              </div>

              {/* Bottom Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setStreamPlaying((p) => !p)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] px-4 py-2 text-xs font-semibold text-white transition-colors"
                  >
                    {streamPlaying ? (
                      <>
                        <Pause className="h-4 w-4" />
                        Pausar clase
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" />
                        Ver clase en vivo
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx(
                        (i) => (i - 1 + session.demoSlides.length) % session.demoSlides.length
                      )
                    }
                    aria-label="Lámina anterior"
                    className="rounded-lg bg-white/10 hover:bg-white/20 p-2 text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => (i + 1) % session.demoSlides.length)}
                    aria-label="Lámina siguiente"
                    className="rounded-lg bg-white/10 hover:bg-white/20 p-2 text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (!isJoined) {
                      setJoinedSessions([...joinedSessions, session.id]);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isJoined
                      ? 'bg-emerald-600/90 text-white'
                      : 'bg-white/15 hover:bg-white/25 text-white'
                  }`}
                >
                  <UserCheck className="h-4 w-4" />
                  {isJoined ? 'Asistencia confirmada' : 'Registrar asistencia'}
                </button>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {session.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {session.instructor} · {session.role} · {session.schedule} ({session.duration})
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {session.topicSummary}
            </p>
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
                Agenda de la sesión
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
                {session.agenda.map((item) => (
                  <li key={item} className="rounded-lg bg-slate-50 dark:bg-slate-900/60 px-3 py-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column: Personal Live Class Notes & Quick Downloads */}
        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Mis apuntes de esta clase
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Guarda trucos, atajos o dudas durante la sesión en vivo.
            </p>
            <textarea
              rows={7}
              maxLength={2000}
              value={draftNote}
              onChange={(e) => setDraftNote(e.target.value)}
              placeholder="Escribe aquí tus notas de la clase..."
              className="mt-3 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-slate-100 focus:border-[#C43E1C] focus:outline-none"
            />
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                {draftNote.length} / 2000
              </span>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                <Save className="h-3.5 w-3.5" />
                Guardar apuntes
              </button>
            </div>
            {noteSavedToast && (
              <p className="mt-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" />
                Apuntes guardados correctamente.
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Material de apoyo de la sesión
            </h3>
            <div className="mt-3 space-y-2">
              {DOWNLOADABLE_MATERIALS.slice(0, 3).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => triggerMaterialDownload(m)}
                  className="w-full flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:border-[#C43E1C] px-3.5 py-2.5 text-left transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {m.title}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {m.moduleRef} · {m.sizeLabel}
                    </p>
                  </div>
                  <Download className="h-4 w-4 text-[#C43E1C] dark:text-[#E85D38] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming & Recorded Sessions Grid */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="h-4 w-4 text-[#C43E1C] dark:text-[#E85D38]" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Calendario de clases en vivo y grabaciones
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LIVE_CLASS_SESSIONS.map((s) => {
            const active = s.id === selectedSessionId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedSessionId(s.id)}
                className={`rounded-2xl border p-5 text-left transition-colors ${
                  active
                    ? 'border-[#C43E1C] bg-[#FEF2EE] dark:border-[#E85D38] dark:bg-[#2A1612]'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="text-xs font-semibold text-[#C43E1C] dark:text-[#E85D38]">
                  {s.status} · {s.duration}
                </div>
                <h4 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {s.title}
                </h4>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {s.instructor} · {s.schedule}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
