import React, { useMemo, useState } from 'react';
import {
  Plus,
  Trash2,
  Copy,
  Play,
  Award,
  CheckCircle2,
  AlertCircle,
  Download,
  Printer,
  ChevronLeft,
  ChevronRight,
  X,
  Lock,
  Save,
} from 'lucide-react';
import {
  COURSE_MODULES,
  SLIDE_LAYOUTS,
  SLIDE_THEMES,
} from '../data/courseData';
import type {
  FinalProjectRecord,
  ModuleProgressRecord,
  SlideItem,
} from '../types/course';
import { SlideCanvasPreview } from './SlideCanvasPreview';

interface FinalProjectAndCertificateProps {
  project: FinalProjectRecord;
  moduleProgress: Record<string, ModuleProgressRecord>;
  onSaveProject: (next: FinalProjectRecord) => void;
  onGoToModules: () => void;
}

export function evaluateProjectRubric(slides: SlideItem[], projectTitle: string) {
  const criteria = [
    {
      id: 'count',
      label: 'Estructura completa (mínimo 4 diapositivas bien definidas)',
      maxPoints: 25,
      earned: slides.length >= 4 ? 25 : Math.round((slides.length / 4) * 25),
      passed: slides.length >= 4,
    },
    {
      id: 'titles',
      label: 'Títulos claros y subtítulos completos en todas las láminas',
      maxPoints: 20,
      earned:
        projectTitle.trim().length >= 4 &&
        slides.every((s) => s.title.trim().length >= 4 && s.subtitle.trim().length >= 4)
          ? 20
          : Math.round(
              (slides.filter((s) => s.title.trim().length >= 4).length /
                Math.max(1, slides.length)) *
                20
            ),
      passed:
        projectTitle.trim().length >= 4 &&
        slides.every((s) => s.title.trim().length >= 4 && s.subtitle.trim().length >= 4),
    },
    {
      id: 'legibility',
      label: 'Regla de legibilidad 6x6 (puntos concisos, sin bloques saturados)',
      maxPoints: 20,
      earned: slides.every((s) => {
        const clean = s.bullets.filter((b) => b.trim().length > 0);
        const concise = clean.every((b) => b.split(/\s+/).length <= 16);
        return clean.length >= 2 && clean.length <= 6 && concise;
      })
        ? 20
        : 10,
      passed: slides.every((s) => {
        const clean = s.bullets.filter((b) => b.trim().length > 0);
        const concise = clean.every((b) => b.split(/\s+/).length <= 16);
        return clean.length >= 2 && clean.length <= 6 && concise;
      }),
    },
    {
      id: 'variety',
      label: 'Variedad visual (al menos 2 diseños/layouts distintos en el deck)',
      maxPoints: 20,
      earned: new Set(slides.map((s) => s.layout)).size >= 2 ? 20 : 8,
      passed: new Set(slides.map((s) => s.layout)).size >= 2,
    },
    {
      id: 'motion',
      label: 'Transiciones y animaciones equilibradas aplicadas',
      maxPoints: 15,
      earned:
        slides.some((s) => s.transition !== 'ninguna') &&
        slides.some((s) => s.animation !== 'ninguna')
          ? 15
          : 5,
      passed:
        slides.some((s) => s.transition !== 'ninguna') &&
        slides.some((s) => s.animation !== 'ninguna'),
    },
  ];

  const totalScore = criteria.reduce((acc, c) => acc + c.earned, 0);
  return { criteria, totalScore };
}

export const FinalProjectAndCertificate: React.FC<FinalProjectAndCertificateProps> = ({
  project,
  moduleProgress,
  onSaveProject,
  onGoToModules,
}) => {
  const [localProject, setLocalProject] = useState<FinalProjectRecord>(project);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [presentMode, setPresentMode] = useState(false);
  const [presentSlideIdx, setPresentSlideIdx] = useState(0);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  const isLocked = localProject.status === 'approved';
  const safeSlideIdx = Math.min(activeSlideIdx, Math.max(0, localProject.slides.length - 1));
  const currentSlide = localProject.slides[safeSlideIdx];

  const rubric = useMemo(
    () => evaluateProjectRubric(localProject.slides, localProject.title),
    [localProject.slides, localProject.title]
  );

  const passedModulesCount = COURSE_MODULES.filter(
    (m) => moduleProgress[m.id]?.quizPassed
  ).length;
  const allModulesPassed = passedModulesCount === COURSE_MODULES.length;
  const averageGrade = Math.round(
    COURSE_MODULES.reduce((acc, m) => acc + (moduleProgress[m.id]?.quizScore || 0), 0) /
      COURSE_MODULES.length
  );

  const certificateUnlocked = allModulesPassed && localProject.status === 'approved';

  const updateSlideField = <K extends keyof SlideItem>(field: K, value: SlideItem[K]) => {
    if (isLocked) return;
    const nextSlides = localProject.slides.map((s, idx) =>
      idx === safeSlideIdx ? { ...s, [field]: value } : s
    );
    setLocalProject({ ...localProject, slides: nextSlides });
  };

  const addNewSlide = () => {
    if (isLocked || localProject.slides.length >= 10) return;
    const newSlide: SlideItem = {
      id: `fp-${Date.now()}`,
      layout: 'contenido',
      title: `Nueva Diapositiva ${localProject.slides.length + 1}`,
      subtitle: 'Idea principal clara y directa',
      bullets: ['Primer argumento clave', 'Segundo dato de apoyo'],
      accentNote: localProject.title || 'Proyecto Final',
      transition: 'desvanecer',
      animation: 'aparecer',
    };
    const nextSlides = [...localProject.slides, newSlide];
    setLocalProject({ ...localProject, slides: nextSlides });
    setActiveSlideIdx(nextSlides.length - 1);
  };

  const duplicateSlide = () => {
    if (isLocked || localProject.slides.length >= 10 || !currentSlide) return;
    const copy: SlideItem = {
      ...currentSlide,
      id: `fp-${Date.now()}`,
      bullets: [...currentSlide.bullets],
    };
    const nextSlides = [
      ...localProject.slides.slice(0, safeSlideIdx + 1),
      copy,
      ...localProject.slides.slice(safeSlideIdx + 1),
    ];
    setLocalProject({ ...localProject, slides: nextSlides });
    setActiveSlideIdx(safeSlideIdx + 1);
  };

  const deleteSlide = (idx: number) => {
    if (isLocked || localProject.slides.length <= 1) return;
    const nextSlides = localProject.slides.filter((_, i) => i !== idx);
    setLocalProject({ ...localProject, slides: nextSlides });
    setActiveSlideIdx(Math.max(0, idx - 1));
  };

  const handleSaveDraft = () => {
    if (isLocked) return;
    const updated: FinalProjectRecord = {
      ...localProject,
      rubricScore: rubric.totalScore,
    };
    setLocalProject(updated);
    onSaveProject(updated);
    setSavedBanner('Borrador guardado correctamente.');
    window.setTimeout(() => setSavedBanner(null), 2600);
  };

  const handleSubmitFinalProject = () => {
    if (isLocked) return;
    if (rubric.totalScore < 80) return;
    if (localProject.studentName.trim().length < 3) {
      setSavedBanner('Escribe tu nombre completo para emitir el certificado.');
      return;
    }

    const code =
      localProject.certificateCode ||
      `APP-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

    const approvedProject: FinalProjectRecord = {
      ...localProject,
      rubricScore: rubric.totalScore,
      status: 'approved',
      certificateCode: code,
    };
    setLocalProject(approvedProject);
    onSaveProject(approvedProject);
    setSavedBanner('¡Proyecto Final entregado y aprobado con éxito!');
  };

  // High-res PNG Certificate Export via HTML5 Canvas
  const downloadCertificatePng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 1130;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 1600, 1130);

    // Outer deep slate frame & PowerPoint vermilion accent
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 18;
    ctx.strokeRect(44, 44, 1512, 1042);

    ctx.strokeStyle = '#C43E1C';
    ctx.lineWidth = 4;
    ctx.strokeRect(70, 70, 1460, 990);

    // Top vermilion bar
    ctx.fillStyle = '#C43E1C';
    ctx.fillRect(70, 70, 1460, 22);

    // Brand Title
    ctx.fillStyle = '#C43E1C';
    ctx.font = 'bold 34px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('AULA POWER POINT', 800, 185);

    ctx.fillStyle = '#475569';
    ctx.font = '600 22px "DM Sans", sans-serif';
    ctx.fillText('CERTIFICADO OFICIAL DE FINALIZACIÓN', 800, 232);

    ctx.fillStyle = '#64748B';
    ctx.font = '400 24px "DM Sans", sans-serif';
    ctx.fillText('Se otorga el presente reconocimiento académico a', 800, 325);

    // Student Name
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 64px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(localProject.studentName || 'Estudiante Certificado', 800, 420);

    // Divider line
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(420, 455);
    ctx.lineTo(1180, 455);
    ctx.stroke();

    // Description
    ctx.fillStyle = '#334155';
    ctx.font = '400 25px "DM Sans", sans-serif';
    ctx.fillText(
      'Por haber completado y aprobado satisfactoriamente los 6 módulos teóricos y prácticos,',
      800,
      530
    );
    ctx.fillText(
      'el entrenamiento de comandos rápidos y el Proyecto Final Obligatorio de Diseño:',
      800,
      568
    );

    ctx.fillStyle = '#C43E1C';
    ctx.font = 'bold 32px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`"${localProject.title}"`, 800, 635);

    // Stats Box
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(300, 700, 1000, 120);
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.strokeRect(300, 700, 1000, 120);

    ctx.fillStyle = '#475569';
    ctx.font = '600 18px "DM Sans", sans-serif';
    ctx.fillText('PROMEDIO DE MÓDULOS', 475, 745);
    ctx.fillText('PROYECTO FINAL', 800, 745);
    ctx.fillText('FECHA DE EMISIÓN', 1125, 745);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 32px "IBM Plex Mono", monospace';
    ctx.fillText(`${averageGrade}%`, 475, 792);
    ctx.fillText(`${localProject.rubricScore}/100`, 800, 792);
    ctx.fillText(new Date().toLocaleDateString('es-ES'), 1125, 792);

    // Footer Signature & Verification Code
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Dirección Académica · AULA POWER POINT', 480, 960);
    ctx.fillStyle = '#64748B';
    ctx.font = '400 18px "IBM Plex Mono", monospace';
    ctx.fillText(`Código de verificación: ${localProject.certificateCode}`, 1120, 960);

    const link = document.createElement('a');
    link.download = `Certificado-AULA-POWER-POINT-${localProject.studentName
      .trim()
      .replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-8">
      {/* Requirements Status Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 no-print">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Requisito 1 · Evaluaciones de módulos
            </p>
            <p className="mt-1 text-base font-bold text-slate-900 dark:text-white tabular-nums">
              {passedModulesCount} de {COURSE_MODULES.length} módulos aprobados
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Debes aprobar las 6 evaluaciones con al menos 70%.
            </p>
          </div>
          {allModulesPassed ? (
            <CheckCircle2 className="h-7 w-7 text-emerald-600 dark:text-emerald-400 shrink-0" />
          ) : (
            <button
              type="button"
              onClick={onGoToModules}
              className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#C43E1C] shrink-0"
            >
              Completar módulos
            </button>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Requisito 2 · Proyecto Final Obligatorio
            </p>
            <p className="mt-1 text-base font-bold text-slate-900 dark:text-white tabular-nums">
              Rúbrica actual: {rubric.totalScore} / 100 pts
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {isLocked
                ? 'Proyecto final entregado y aprobado.'
                : 'Alcanza al menos 80/100 puntos y haz clic en Entregar Proyecto.'}
            </p>
          </div>
          {isLocked ? (
            <CheckCircle2 className="h-7 w-7 text-emerald-600 dark:text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="h-7 w-7 text-[#C43E1C] dark:text-[#E85D38] shrink-0" />
          )}
        </div>
      </div>

      {/* Official Certificate Showcase (Unlocked or Locked Preview) */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-6 sm:p-8 print-only-certificate">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800 no-print">
          <div className="flex items-center gap-3">
            <Award className="h-6 w-6 text-[#C43E1C] dark:text-[#E85D38]" />
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Certificado Oficial de AULA POWER POINT
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {certificateUnlocked
                  ? '¡Felicidades! Cumpliste todos los requisitos académicos.'
                  : 'Se desbloquea automáticamente al aprobar los 6 módulos y entregar tu Proyecto Final (≥ 80 pts).'}
              </p>
            </div>
          </div>

          {certificateUnlocked && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={downloadCertificatePng}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                <Download className="h-4 w-4" />
                Descargar certificado PNG
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Printer className="h-4 w-4" />
                Imprimir / PDF
              </button>
            </div>
          )}
        </div>

        {certificateUnlocked ? (
          <div className="mt-6 mx-auto max-w-3xl rounded-xl border-4 border-slate-900 dark:border-slate-200 bg-white text-slate-900 p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-[#C43E1C]" />
            <p className="font-display text-sm font-extrabold tracking-widest text-[#C43E1C]">
              AULA POWER POINT
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-500">
              CERTIFICADO DE FINALIZACIÓN DEL CURSO COMPLETO
            </p>
            <p className="mt-6 text-sm text-slate-500">Se otorga el presente certificado a:</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
              {localProject.studentName}
            </h2>
            <p className="mt-4 text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
              Por aprobar los 6 módulos teóricos y prácticos de Microsoft PowerPoint y completar con éxito el Proyecto Final Obligatorio{' '}
              <strong className="text-slate-900">&ldquo;{localProject.title}&rdquo;</strong>.
            </p>
            <div className="mt-7 grid grid-cols-3 gap-4 rounded-xl bg-slate-50 border border-slate-200 p-4 text-center">
              <div>
                <p className="text-[11px] font-semibold text-slate-500">Promedio módulos</p>
                <p className="mt-1 font-mono text-lg font-bold tabular-nums text-slate-900">
                  {averageGrade}%
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500">Proyecto final</p>
                <p className="mt-1 font-mono text-lg font-bold tabular-nums text-slate-900">
                  {localProject.rubricScore} / 100
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500">Código</p>
                <p className="mt-1 font-mono text-sm font-bold text-[#C43E1C]">
                  {localProject.certificateCode}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-8 text-center">
            <Lock className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-3 text-sm font-bold text-slate-900 dark:text-slate-100">
              Certificado bloqueado hasta cumplir los 2 requisitos
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Diseña tu presentación abajo con al menos 4 diapositivas bien presentadas (puntaje ≥ 80/100) y aprueba los 6 exámenes de módulo.
            </p>
          </div>
        )}
      </section>

      {/* Final Project Deck Builder */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-6 space-y-6 no-print">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Estudio del Proyecto Final Obligatorio
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Crea una presentación bien estructurada (mínimo 4 diapositivas) aplicando todo lo aprendido
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPresentSlideIdx(0);
                setPresentMode(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Vista presentación
            </button>
            {!isLocked && (
              <>
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <Save className="h-3.5 w-3.5" />
                  Guardar borrador
                </button>
                <button
                  type="button"
                  onClick={handleSubmitFinalProject}
                  disabled={rubric.totalScore < 80}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] disabled:opacity-40 px-4 py-2 text-xs font-semibold text-white transition-colors"
                >
                  <Award className="h-4 w-4" />
                  Entregar Proyecto Final
                </button>
              </>
            )}
          </div>
        </div>

        {savedBanner && (
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-4 py-3 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
            {savedBanner}
          </div>
        )}

        {/* Project Metadata Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Nombre completo del estudiante (para el certificado)
            </label>
            <input
              type="text"
              maxLength={120}
              disabled={isLocked}
              value={localProject.studentName}
              onChange={(e) =>
                setLocalProject({ ...localProject, studentName: e.target.value })
              }
              placeholder="Ej. María Fernanda López"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 disabled:opacity-60"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Título del proyecto final
            </label>
            <input
              type="text"
              maxLength={140}
              disabled={isLocked}
              value={localProject.title}
              onChange={(e) => setLocalProject({ ...localProject, title: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 disabled:opacity-60"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Paleta / Tema de la presentación
            </label>
            <select
              disabled={isLocked}
              value={localProject.themeId}
              onChange={(e) => setLocalProject({ ...localProject, themeId: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 disabled:opacity-60"
            >
              {SLIDE_THEMES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Workspace Grid: Thumbnails + Preview + Editor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Slide Thumbnails Rail */}
          <div className="lg:col-span-3 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300 tabular-nums">
                Diapositivas ({localProject.slides.length})
              </span>
              {!isLocked && localProject.slides.length < 10 && (
                <button
                  type="button"
                  onClick={addNewSlide}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C43E1C] dark:text-[#E85D38] hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Nueva (Ctrl+M)
                </button>
              )}
            </div>
            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {localProject.slides.map((s, idx) => (
                <div
                  key={s.id}
                  onClick={() => setActiveSlideIdx(idx)}
                  className={`cursor-pointer rounded-xl border p-2.5 transition-colors ${
                    idx === safeSlideIdx
                      ? 'border-[#C43E1C] bg-[#FEF2EE] dark:border-[#E85D38] dark:bg-[#2A1612]'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-slate-500 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate flex-1">
                      {SLIDE_LAYOUTS.find((l) => l.id === s.layout)?.name}
                    </span>
                    {!isLocked && localProject.slides.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteSlide(idx);
                        }}
                        aria-label="Eliminar diapositiva"
                        className="text-slate-400 hover:text-red-600 p-1"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {s.title || 'Sin título'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Center Canvas Preview */}
          <div className="lg:col-span-5 space-y-3">
            {currentSlide && (
              <SlideCanvasPreview
                slide={currentSlide}
                themeId={localProject.themeId}
                slideNumber={safeSlideIdx + 1}
                totalSlides={localProject.slides.length}
              />
            )}
            {!isLocked && (
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Editando diapositiva {safeSlideIdx + 1}</span>
                <button
                  type="button"
                  onClick={duplicateSlide}
                  className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300 hover:text-[#C43E1C]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Duplicar diapositiva
                </button>
              </div>
            )}
          </div>

          {/* Right Slide Property Inspector */}
          {currentSlide && (
            <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Diseño (Layout)
                </label>
                <select
                  disabled={isLocked}
                  value={currentSlide.layout}
                  onChange={(e) =>
                    updateSlideField('layout', e.target.value as SlideItem['layout'])
                  }
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131C2E] px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
                >
                  {SLIDE_LAYOUTS.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Título
                </label>
                <input
                  type="text"
                  maxLength={90}
                  disabled={isLocked}
                  value={currentSlide.title}
                  onChange={(e) => updateSlideField('title', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131C2E] px-3 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Subtítulo
                </label>
                <input
                  type="text"
                  maxLength={120}
                  disabled={isLocked}
                  value={currentSlide.subtitle}
                  onChange={(e) => updateSlideField('subtitle', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131C2E] px-3 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Viñetas ({currentSlide.bullets.length}/5)
                  </label>
                  {!isLocked && currentSlide.bullets.length < 5 && (
                    <button
                      type="button"
                      onClick={() =>
                        updateSlideField('bullets', [...currentSlide.bullets, 'Punto clave'])
                      }
                      className="text-xs font-semibold text-[#C43E1C] dark:text-[#E85D38]"
                    >
                      + Punto
                    </button>
                  )}
                </div>
                <div className="space-y-1.5">
                  {currentSlide.bullets.map((b, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <input
                        type="text"
                        maxLength={100}
                        disabled={isLocked}
                        value={b}
                        onChange={(e) => {
                          const next = [...currentSlide.bullets];
                          next[i] = e.target.value;
                          updateSlideField('bullets', next);
                        }}
                        className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131C2E] px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                      />
                      {!isLocked && currentSlide.bullets.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateSlideField(
                              'bullets',
                              currentSlide.bullets.filter((_, bi) => bi !== i)
                            )
                          }
                          aria-label="Borrar viñeta"
                          className="p-1 text-slate-400 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Transición
                  </label>
                  <select
                    disabled={isLocked}
                    value={currentSlide.transition}
                    onChange={(e) =>
                      updateSlideField(
                        'transition',
                        e.target.value as SlideItem['transition']
                      )
                    }
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131C2E] px-2 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                  >
                    <option value="ninguna">Ninguna</option>
                    <option value="desvanecer">Desvanecer</option>
                    <option value="empujar">Empujar</option>
                    <option value="transformar">Transformación</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Animación
                  </label>
                  <select
                    disabled={isLocked}
                    value={currentSlide.animation}
                    onChange={(e) =>
                      updateSlideField(
                        'animation',
                        e.target.value as SlideItem['animation']
                      )
                    }
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131C2E] px-2 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                  >
                    <option value="ninguna">Ninguna</option>
                    <option value="aparecer">Aparecer</option>
                    <option value="desplazar">Desplazar</option>
                    <option value="zoom">Zoom</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Live Automated Quality Rubric */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Rúbrica automática de calidad de diapositivas
            </h4>
            <span className="font-mono text-sm font-bold tabular-nums text-[#C43E1C] dark:text-[#E85D38]">
              {rubric.totalScore} / 100 pts (Mínimo requerido: 80)
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {rubric.criteria.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold tabular-nums text-slate-900 dark:text-white">
                    {c.earned}/{c.maxPoints}
                  </span>
                  {c.passed ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  )}
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-snug">
                  {c.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Deck Presentation Modal */}
      {presentMode && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 flex flex-col items-center justify-center p-4 sm:p-10 no-print">
          <div className="w-full max-w-5xl space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>
                {localProject.title} · Diapositiva {presentSlideIdx + 1} de{' '}
                {localProject.slides.length}
              </span>
              <button
                type="button"
                onClick={() => setPresentMode(false)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-1.5 text-white font-semibold"
              >
                <X className="h-4 w-4" />
                Cerrar presentación
              </button>
            </div>
            <SlideCanvasPreview
              slide={localProject.slides[presentSlideIdx]}
              themeId={localProject.themeId}
              slideNumber={presentSlideIdx + 1}
              totalSlides={localProject.slides.length}
              animationKey={presentSlideIdx}
            />
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                disabled={presentSlideIdx === 0}
                onClick={() => setPresentSlideIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 px-4 py-2 text-xs font-semibold text-white"
              >
                <ChevronLeft className="h-4 w-4" />
                Anterior
              </button>
              <button
                type="button"
                disabled={presentSlideIdx >= localProject.slides.length - 1}
                onClick={() =>
                  setPresentSlideIdx((i) =>
                    Math.min(localProject.slides.length - 1, i + 1)
                  )
                }
                className="inline-flex items-center gap-1 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] disabled:opacity-30 px-4 py-2 text-xs font-semibold text-white"
              >
                Siguiente
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
