import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FileDown,
  Keyboard,
  Layers,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Play,
  Radio,
  Sun,
  X,
} from 'lucide-react';
import { ASSETS, COURSE_MODULES } from './data/courseData';
import type { AppSection } from './types/course';
import { useCourseStore } from './hooks/useCourseStore';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { StepByStepEntry } from './components/StepByStepEntry';
import { PowerPointAnatomy } from './components/PowerPointAnatomy';
import { ModuleVideoPlayer } from './components/ModuleVideoPlayer';
import { BeginnerTemplatesStudio } from './components/BeginnerTemplatesStudio';
import { ModuleQuizAndPractice } from './components/ModuleQuizAndPractice';
import { ShortcutsLab } from './components/ShortcutsLab';
import { ExportGuideSimulator } from './components/ExportGuideSimulator';
import { GradebookDashboard } from './components/GradebookDashboard';
import { LiveClassesView } from './components/LiveClassesView';
import { FinalProjectAndCertificate } from './components/FinalProjectAndCertificate';

type LabTab = 'partes' | 'plantillas' | 'atajos' | 'exportar';

const NAV_ITEMS: { id: AppSection; label: string }[] = [
  { id: 'modulos', label: 'Módulos' },
  { id: 'laboratorio', label: 'Laboratorio' },
  { id: 'envivo', label: 'En Vivo' },
  { id: 'notas', label: 'Notas' },
  { id: 'proyecto', label: 'Proyecto' },
];

export default function App() {
  const store = useCourseStore();
  const [section, setSection] = useState<AppSection>('inicio');
  const [activeModuleId, setActiveModuleId] = useState<string>(COURSE_MODULES[0].id);
  const [labTab, setLabTab] = useState<LabTab>('partes');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeModule =
    COURSE_MODULES.find((m) => m.id === activeModuleId) || COURSE_MODULES[0];
  const activeProgress = store.moduleProgress[activeModule.id] || {
    moduleId: activeModule.id,
    videoWatched: false,
    practiceCompleted: false,
    quizScore: 0,
    quizPassed: false,
    attempts: 0,
  };

  const passedModulesCount = COURSE_MODULES.filter(
    (m) => store.moduleProgress[m.id]?.quizPassed
  ).length;
  const averageScore = Math.round(
    COURSE_MODULES.reduce(
      (acc, m) => acc + (store.moduleProgress[m.id]?.quizScore || 0),
      0
    ) / COURSE_MODULES.length
  );

  const navigate = (next: AppSection) => {
    setSection(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openModule = (modId: string) => {
    setActiveModuleId(modId);
    navigate('modulos');
  };

  const openLabTab = (tab: LabTab) => {
    setLabTab(tab);
    navigate('laboratorio');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 transition-colors">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur-sm no-print">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('inicio')}
            className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 flex items-center gap-2.5 cursor-pointer"
          >
            <img
              src={ASSETS.appIcon}
              alt="Logo AULA POWER POINT"
              referrerPolicy="no-referrer"
              className="h-8 w-8 rounded-lg object-cover shrink-0"
            />
            <span>AULA POWER POINT</span>
          </button>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    isActive
                      ? 'border-[#C43E1C] dark:border-[#E85D38] text-slate-900 dark:text-white font-semibold'
                      : 'border-transparent hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (Auth on desktop / Menu button on mobile) */}
          <div className="flex items-center gap-2 shrink-0">
            {store.user ? (
              <button
                type="button"
                onClick={store.logout}
                disabled={store.authLoading}
                className="hidden md:inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-[#C43E1C] transition-colors whitespace-nowrap shrink-0"
              >
                <span className="max-w-[120px] truncate">
                  {store.user.displayName?.split(' ')[0] || 'Estudiante'}
                </span>
                <LogOut className="h-3.5 w-3.5 text-slate-500" />
              </button>
            ) : (
              <button
                type="button"
                onClick={store.login}
                disabled={store.authLoading}
                className="hidden md:inline-flex items-center gap-2 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Guardar progreso</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Abrir menú"
              className="md:hidden rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => navigate('inicio')}
                className={`rounded-lg px-3 py-2.5 text-left text-sm font-semibold ${
                  section === 'inicio'
                    ? 'bg-[#C43E1C] text-white'
                    : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                }`}
              >
                Inicio
              </button>
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`rounded-lg px-3 py-2.5 text-left text-sm font-semibold ${
                    section === item.id
                      ? 'bg-[#C43E1C] text-white'
                      : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={store.toggleDarkMode}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                {store.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                <span>{store.darkMode ? 'Modo claro' : 'Modo oscuro'}</span>
              </button>
              <PWAInstallButton compact />
              {store.user ? (
                <button
                  type="button"
                  onClick={store.logout}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Salir
                </button>
              ) : (
                <button
                  type="button"
                  onClick={store.login}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#C43E1C] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Iniciar sesión
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Secondary Workspace Utility Bar (Theme Toggle + PWA Install + Quick Breadcrumb) */}
      <div className="border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#0E1627] no-print">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              Curso Completo de PowerPoint
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {passedModulesCount}/6 módulos aprobados
            </span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline tabular-nums">
              Promedio: {averageScore}%
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={store.toggleDarkMode}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131C2E] px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#C43E1C] dark:hover:border-[#E85D38] transition-colors whitespace-nowrap shrink-0"
            >
              {store.darkMode ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span>Modo claro</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-slate-600" />
                  <span>Modo oscuro</span>
                </>
              )}
            </button>
            <PWAInstallButton compact />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-[1280px] px-4 sm:px-6 py-8 sm:py-10">
        {/* ================= SECTION: INICIO ================= */}
        {section === 'inicio' && (
          <div className="space-y-12">
            {/* Balanced 2-Column Hero */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-7 sm:p-10">
                <div>
                  <p className="text-xs font-semibold text-[#C43E1C] dark:text-[#E85D38]">
                    Academia Interactiva · De Principiante a Certificado
                  </p>
                  <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                    Domina Microsoft PowerPoint paso a paso y diseña diapositivas memorables
                  </h1>
                  <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                    Aprende desde cómo abrir el programa y dominar cada parte de su interfaz, hasta crear presentaciones con plantillas interactivas, atajos de teclado, exportación profesional y proyecto final certificado.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openModule(COURSE_MODULES[0].id)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] px-5 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    Comenzar Módulo 1
                  </button>
                  <button
                    type="button"
                    onClick={() => openLabTab('plantillas')}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-slate-400 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors"
                  >
                    Probar plantillas interactivas
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 min-h-[300px]">
                <img
                  src={ASSETS.heroDesk}
                  alt="Espacio de estudio de AULA POWER POINT mostrando una presentación profesional"
                  referrerPolicy="no-referrer"
                  className="h-full w-full lg:h-full object-cover"
                />
              </div>
            </section>

            {/* Full-Width 4-Column Capability Strip */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                type="button"
                onClick={() => navigate('modulos')}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] hover:border-[#C43E1C] dark:hover:border-[#E85D38] p-5 text-left transition-colors"
              >
                <BookOpen className="h-5 w-5 text-[#C43E1C] dark:text-[#E85D38]" />
                <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  6 Módulos con Videoclases
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Videos narrados por tema, prácticas interactivas y exámenes con listas desplegables y V/F.
                </p>
              </button>

              <button
                type="button"
                onClick={() => openLabTab('atajos')}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] hover:border-[#C43E1C] dark:hover:border-[#E85D38] p-5 text-left transition-colors"
              >
                <Keyboard className="h-5 w-5 text-[#C43E1C] dark:text-[#E85D38]" />
                <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  Laboratorio de Atajos
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Entrena comandos rápidos reales en tu teclado o celular: Ctrl+M, Ctrl+D, F5 y más.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigate('envivo')}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] hover:border-[#C43E1C] dark:hover:border-[#E85D38] p-5 text-left transition-colors"
              >
                <Radio className="h-5 w-5 text-[#C43E1C] dark:text-[#E85D38]" />
                <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  Clases en Vivo y Guías
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Asiste a sesiones guiadas con apuntes guardados y descarga materiales imprimibles.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigate('proyecto')}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] hover:border-[#C43E1C] dark:hover:border-[#E85D38] p-5 text-left transition-colors"
              >
                <Award className="h-5 w-5 text-[#C43E1C] dark:text-[#E85D38]" />
                <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  Proyecto Final y Certificado
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Construye tu presentación obligatoria con rúbrica en vivo y obtén tu certificado oficial.
                </p>
              </button>
            </section>

            {/* Step-by-step Entry Preview right on Home */}
            <StepByStepEntry onGoToAnatomy={() => openLabTab('partes')} />

            {/* Course Curriculum Overview */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Plan de estudios completo
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Cada módulo incluye videoclases explicativas, ejercicio práctico y evaluación calificable
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('notas')}
                  className="text-xs font-semibold text-[#C43E1C] dark:text-[#E85D38] hover:underline"
                >
                  Ver mi control de notas completo →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {COURSE_MODULES.map((mod) => {
                  const rec = store.moduleProgress[mod.id];
                  const passed = rec?.quizPassed;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => openModule(mod.id)}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] hover:border-[#C43E1C] dark:hover:border-[#E85D38] p-5 text-left flex flex-col justify-between transition-colors"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                          <span>
                            Módulo 0{mod.number} · {mod.level} · {mod.durationLabel}
                          </span>
                          {passed && (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          )}
                        </div>
                        <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                          {mod.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {mod.summary}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                        <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                          {rec && rec.attempts > 0 ? `Nota: ${rec.quizScore}%` : 'Sin evaluar aún'}
                        </span>
                        <span className="font-semibold text-[#C43E1C] dark:text-[#E85D38] inline-flex items-center gap-1">
                          Abrir módulo
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ================= SECTION: MODULOS ================= */}
        {section === 'modulos' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sidebar Module Selector */}
            <aside className="lg:col-span-3 space-y-2 lg:sticky lg:top-20">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 px-1 mb-2">
                Módulos del curso (6)
              </p>
              {COURSE_MODULES.map((mod) => {
                const isSelected = mod.id === activeModule.id;
                const rec = store.moduleProgress[mod.id];
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      setActiveModuleId(mod.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                      isSelected
                        ? 'border-[#C43E1C] bg-[#FEF2EE] dark:border-[#E85D38] dark:bg-[#2A1612]'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#C43E1C] dark:text-[#E85D38] tabular-nums">
                        0{mod.number}
                      </span>
                      {rec?.quizPassed && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      )}
                    </div>
                    <p className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                      {mod.shortTitle}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {mod.durationLabel} · {rec && rec.attempts > 0 ? `Nota ${rec.quizScore}%` : 'Pendiente'}
                    </p>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => navigate('proyecto')}
                className="w-full mt-3 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-4 py-3 text-xs font-bold flex items-center justify-between hover:opacity-90 transition-opacity"
              >
                <span>Proyecto Final y Certificado</span>
                <Award className="h-4 w-4" />
              </button>
            </aside>

            {/* Module Main Learning Flow */}
            <div className="lg:col-span-9 space-y-8">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-6">
                <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
                  <span>Módulo 0{activeModule.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>Nivel {activeModule.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeModule.durationLabel}</span>
                </div>
                <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {activeModule.title}
                </h1>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeModule.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
                    Lo que dominarás en este módulo:
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                    {activeModule.objectives.map((obj) => (
                      <li
                        key={obj}
                        className="rounded-lg bg-slate-50 dark:bg-slate-900/60 p-3 leading-snug"
                      >
                        {obj}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Video Class for EVERY Module */}
              <ModuleVideoPlayer
                moduleTitle={activeModule.title}
                chapters={activeModule.videoChapters}
                isCompleted={activeProgress.videoWatched}
                onComplete={() =>
                  store.updateModuleProgress(activeModule.id, { videoWatched: true })
                }
              />

              {/* Structured Bite-Sized Lessons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeModule.lessons.map((les) => (
                  <article
                    key={les.heading}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {les.heading}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {les.body}
                      </p>
                    </div>
                    <p className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                      <strong className="text-[#C43E1C] dark:text-[#E85D38]">Truco práctico: </strong>
                      {les.tip}
                    </p>
                  </article>
                ))}
              </div>

              {/* Contextual Interactive Sandbox per Module */}
              {activeModule.id === 'mod-1' && (
                <StepByStepEntry onGoToAnatomy={() => openModule('mod-2')} />
              )}
              {activeModule.id === 'mod-2' && (
                <PowerPointAnatomy
                  onExploreAll={() =>
                    store.updateModuleProgress('mod-2', { practiceCompleted: true })
                  }
                />
              )}
              {(activeModule.id === 'mod-3' || activeModule.id === 'mod-4') && (
                <BeginnerTemplatesStudio />
              )}
              {activeModule.id === 'mod-5' && (
                <ShortcutsLab
                  shortcutProgress={store.shortcutProgress}
                  onUpdateProgress={store.updateShortcutProgress}
                />
              )}
              {activeModule.id === 'mod-6' && <ExportGuideSimulator />}

              {/* Practical Task + Dropdown & True/False Evaluation */}
              <ModuleQuizAndPractice
                module={activeModule}
                progress={activeProgress}
                onPracticeComplete={() =>
                  store.updateModuleProgress(activeModule.id, {
                    practiceCompleted: true,
                  })
                }
                onQuizSubmit={(score, passed) =>
                  store.updateModuleProgress(activeModule.id, {
                    quizScore: score,
                    quizPassed: passed,
                    attempts: activeProgress.attempts + 1,
                  })
                }
                onNextModule={
                  activeModule.number < COURSE_MODULES.length
                    ? () => openModule(COURSE_MODULES[activeModule.number].id)
                    : () => navigate('proyecto')
                }
              />
            </div>
          </div>
        )}

        {/* ================= SECTION: LABORATORIO ================= */}
        {section === 'laboratorio' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  Laboratorio Práctico de PowerPoint
                </h1>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Explora la interfaz, edita plantillas interactivas, entrena comandos rápidos y practica exportación
                </p>
              </div>

              {/* Segmented Functional Tabs */}
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900">
                {(
                  [
                    { id: 'partes', label: 'Partes de PPT', icon: Layers },
                    { id: 'plantillas', label: 'Plantillas', icon: BookOpen },
                    { id: 'atajos', label: 'Comandos rápidos', icon: Keyboard },
                    { id: 'exportar', label: 'Guardar y exportar', icon: FileDown },
                  ] as const
                ).map((t) => {
                  const Icon = t.icon;
                  const active = labTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setLabTab(t.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-white dark:bg-[#131C2E] text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {labTab === 'partes' && <PowerPointAnatomy />}
            {labTab === 'plantillas' && <BeginnerTemplatesStudio />}
            {labTab === 'atajos' && (
              <ShortcutsLab
                shortcutProgress={store.shortcutProgress}
                onUpdateProgress={store.updateShortcutProgress}
              />
            )}
            {labTab === 'exportar' && <ExportGuideSimulator />}
          </div>
        )}

        {/* ================= SECTION: EN VIVO ================= */}
        {section === 'envivo' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Clases en Vivo y Sesiones Guiadas
              </h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Sigue la presentación del instructor en tiempo real, toma apuntes y descarga guías de apoyo
              </p>
            </div>
            <LiveClassesView
              savedNotes={store.liveNotes}
              onSaveNote={store.saveLiveNote}
            />
          </div>
        )}

        {/* ================= SECTION: NOTAS Y MATERIALES ================= */}
        {section === 'notas' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Control de Notas, Progreso y Materiales
              </h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Consulta tus calificaciones módulo por módulo y descarga las guías de estudio del curso
              </p>
            </div>
            <GradebookDashboard
              moduleProgress={store.moduleProgress}
              shortcutProgress={store.shortcutProgress}
              finalProject={store.finalProject}
              onOpenModule={openModule}
              onOpenProject={() => navigate('proyecto')}
            />
          </div>
        )}

        {/* ================= SECTION: PROYECTO FINAL Y CERTIFICADO ================= */}
        {section === 'proyecto' && (
          <div className="space-y-6">
            <div className="no-print">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Proyecto Final Obligatorio y Certificado
              </h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Crea una presentación impecable de al menos 4 diapositivas para obtener tu certificado oficial de AULA POWER POINT
              </p>
            </div>
            <FinalProjectAndCertificate
              project={store.finalProject}
              moduleProgress={store.moduleProgress}
              onSaveProject={store.saveFinalProject}
              onGoToModules={() => navigate('modulos')}
            />
          </div>
        )}
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] py-8 no-print">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2.5">
            <img
              src={ASSETS.appIcon}
              alt="AULA POWER POINT"
              referrerPolicy="no-referrer"
              className="h-6 w-6 rounded-md object-cover"
            />
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              AULA POWER POINT
            </span>
            <span aria-hidden="true">·</span>
            <span>Formación interactiva de Microsoft PowerPoint</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('modulos')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Módulos
            </button>
            <button
              type="button"
              onClick={() => openLabTab('atajos')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Comandos rápidos
            </button>
            <button
              type="button"
              onClick={() => navigate('notas')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Materiales y Notas
            </button>
            <button
              type="button"
              onClick={() => navigate('proyecto')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Certificado
            </button>
          </div>
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
