import React from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  FileText,
  ArrowUpRight,
  Award,
  BookOpen,
} from 'lucide-react';
import { COURSE_MODULES, DOWNLOADABLE_MATERIALS } from '../data/courseData';
import type {
  DownloadableMaterial,
  FinalProjectRecord,
  ModuleProgressRecord,
  ShortcutProgressRecord,
} from '../types/course';

interface GradebookDashboardProps {
  moduleProgress: Record<string, ModuleProgressRecord>;
  shortcutProgress: ShortcutProgressRecord;
  finalProject: FinalProjectRecord;
  onOpenModule: (moduleId: string) => void;
  onOpenProject: () => void;
}

export function triggerMaterialDownload(material: DownloadableMaterial) {
  const blob = new Blob([material.content], { type: material.mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = material.fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const GradebookDashboard: React.FC<GradebookDashboardProps> = ({
  moduleProgress,
  shortcutProgress,
  finalProject,
  onOpenModule,
  onOpenProject,
}) => {
  const rows = COURSE_MODULES.map((mod) => {
    const rec = moduleProgress[mod.id] || {
      moduleId: mod.id,
      videoWatched: false,
      practiceCompleted: false,
      quizScore: 0,
      quizPassed: false,
      attempts: 0,
    };
    return { mod, rec };
  });

  const passedModules = rows.filter((r) => r.rec.quizPassed).length;
  const totalQuizSum = rows.reduce((acc, r) => acc + r.rec.quizScore, 0);
  const averageScore = Math.round(totalQuizSum / COURSE_MODULES.length);

  // Overall progress: 6 modules (video + practice + quiz = 18 units) + final project (2 units) = 20 units
  const completedUnits =
    rows.reduce(
      (acc, r) =>
        acc +
        (r.rec.videoWatched ? 1 : 0) +
        (r.rec.practiceCompleted ? 1 : 0) +
        (r.rec.quizPassed ? 1 : 0),
      0
    ) + (finalProject.status === 'approved' ? 2 : 0);

  const overallPercent = Math.round((completedUnits / 20) * 100);
  const certificateReady =
    passedModules === COURSE_MODULES.length && finalProject.status === 'approved';

  return (
    <div className="space-y-8">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Progreso total del curso
          </p>
          <p className="mt-2 font-mono text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {overallPercent}%
          </p>
          <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#C43E1C] dark:bg-[#E85D38] transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Promedio de evaluaciones
          </p>
          <p className="mt-2 font-mono text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {averageScore} / 100
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Módulos aprobados: {passedModules} de {COURSE_MODULES.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Comandos rápidos dominados
          </p>
          <p className="mt-2 font-mono text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {shortcutProgress.completedIds.length} / 12
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Precisión: {shortcutProgress.accuracy}% · Racha: {shortcutProgress.bestStreak}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Estado del certificado
            </p>
            <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Award
                className={`h-5 w-5 shrink-0 ${
                  certificateReady
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-[#C43E1C] dark:text-[#E85D38]'
                }`}
              />
              <span>{certificateReady ? 'Desbloqueado' : 'En progreso'}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenProject}
            className="mt-3 text-left text-xs font-semibold text-[#C43E1C] dark:text-[#E85D38] hover:underline inline-flex items-center gap-1"
          >
            {certificateReady ? 'Descargar mi certificado' : 'Ir al Proyecto Final'}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Module Gradebook Table */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Control de notas por módulo
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tu rendimiento académico se actualiza automáticamente al completar videos, prácticas y exámenes
            </p>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Nota mínima de aprobación: 70%
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <th className="px-6 py-3.5">Módulo</th>
                <th className="px-4 py-3.5">Videoclase</th>
                <th className="px-4 py-3.5">Práctica</th>
                <th className="px-4 py-3.5">Nota examen</th>
                <th className="px-4 py-3.5">Estado</th>
                <th className="px-6 py-3.5 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {rows.map(({ mod, rec }) => (
                <tr
                  key={mod.id}
                  className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      0{mod.number}. {mod.shortTitle}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {mod.level} · {mod.durationLabel}
                    </div>
                  </td>
                  <td className="px-4 py-4 text-xs">
                    {rec.videoWatched ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" />
                        Visto
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                        <Clock className="h-4 w-4" />
                        Pendiente
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4 text-xs">
                    {rec.practiceCompleted ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" />
                        Completada
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                        <Clock className="h-4 w-4" />
                        Pendiente
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4 font-mono font-bold tabular-nums text-slate-900 dark:text-white">
                    {rec.attempts > 0 ? `${rec.quizScore}%` : '—'}
                  </td>
                  <td className="px-4 py-4 text-xs font-semibold">
                    {rec.quizPassed ? (
                      <span className="text-emerald-700 dark:text-emerald-400">Aprobado</span>
                    ) : rec.attempts > 0 ? (
                      <span className="text-amber-700 dark:text-amber-400">Reforzar</span>
                    ) : (
                      <span className="text-slate-500 dark:text-slate-400">Sin evaluar</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onOpenModule(mod.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#C43E1C] dark:hover:border-[#E85D38] transition-colors whitespace-nowrap"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {rec.quizPassed ? 'Repasar' : 'Estudiar'}
                    </button>
                  </td>
                </tr>
              ))}
              {/* Mandatory Final Project Row */}
              <tr className="bg-slate-50/60 dark:bg-slate-900/40">
                <td className="px-6 py-4">
                  <div className="font-bold text-slate-900 dark:text-white">
                    Proyecto Final Obligatorio
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Presentación completa de mínimo 4 diapositivas bien diseñadas
                  </div>
                </td>
                <td className="px-4 py-4 text-xs text-slate-500 dark:text-slate-400">—</td>
                <td className="px-4 py-4 text-xs tabular-nums text-slate-700 dark:text-slate-300">
                  {finalProject.slides.length} diapositivas
                </td>
                <td className="px-4 py-4 font-mono font-bold tabular-nums text-slate-900 dark:text-white">
                  {finalProject.rubricScore} / 100
                </td>
                <td className="px-4 py-4 text-xs font-semibold">
                  {finalProject.status === 'approved' ? (
                    <span className="text-emerald-700 dark:text-emerald-400">Entregado y aprobado</span>
                  ) : (
                    <span className="text-[#C43E1C] dark:text-[#E85D38]">Obligatorio</span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    type="button"
                    onClick={onOpenProject}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] px-3 py-1.5 text-xs font-semibold text-white transition-colors whitespace-nowrap"
                  >
                    Abrir proyecto
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Downloadable Study Materials */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Biblioteca de materiales descargables
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Guías prácticas, hojas de comandos rápidos y rúbrica oficial listos para guardar o imprimir
            </p>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {DOWNLOADABLE_MATERIALS.length} recursos incluidos
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {DOWNLOADABLE_MATERIALS.map((mat) => (
            <div
              key={mat.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-4 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{mat.moduleRef}</span>
                  <span aria-hidden="true">·</span>
                  <span>{mat.format}</span>
                  <span aria-hidden="true">·</span>
                  <span>{mat.sizeLabel}</span>
                </div>
                <h4 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <FileText className="h-4 w-4 text-[#C43E1C] dark:text-[#E85D38] shrink-0" />
                  <span>{mat.title}</span>
                </h4>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {mat.description}
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => triggerMaterialDownload(mat)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131C2E] hover:border-[#C43E1C] dark:hover:border-[#E85D38] px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors"
                >
                  <Download className="h-3.5 w-3.5 text-[#C43E1C] dark:text-[#E85D38]" />
                  Descargar material
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
