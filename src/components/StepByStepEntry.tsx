import React, { useState } from 'react';
import {
  Search,
  Monitor,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Plus,
  LayoutGrid,
  Globe,
} from 'lucide-react';
import { ASSETS, ENTRY_STEPS } from '../data/courseData';

interface StepByStepEntryProps {
  onGoToAnatomy?: () => void;
}

export const StepByStepEntry: React.FC<StepByStepEntryProps> = ({ onGoToAnatomy }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const stepData = ENTRY_STEPS[currentStep];

  const handleNext = () => {
    if (currentStep < ENTRY_STEPS.length - 1) {
      setCurrentStep((s) => s + 1);
    } else if (onGoToAnatomy) {
      onGoToAnatomy();
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Cómo entrar a PowerPoint paso a paso
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Simulación visual interactiva para principiantes absolutos
          </p>
        </div>

        {/* Step selector */}
        <div className="flex items-center gap-1.5">
          {ENTRY_STEPS.map((st, idx) => (
            <button
              key={st.step}
              type="button"
              onClick={() => setCurrentStep(idx)}
              className={`h-9 px-3 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                idx === currentStep
                  ? 'bg-[#C43E1C] text-white'
                  : idx < currentStep
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Paso {st.step}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Interactive Visual Simulation Frame */}
        <div className="lg:col-span-7 bg-slate-900 p-6 flex flex-col justify-between min-h-[320px]">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
            <span className="inline-flex items-center gap-1.5">
              <Monitor className="h-3.5 w-3.5" />
              Pantalla simulada · Paso {stepData.step} de {ENTRY_STEPS.length}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" />
              Windows / office.com
            </span>
          </div>

          {currentStep === 0 && (
            <div className="flex-1 rounded-xl bg-gradient-to-br from-slate-800 to-slate-950 border border-slate-700 p-5 flex flex-col justify-between">
              <div className="text-center my-auto py-8">
                <p className="text-sm text-slate-300">Escritorio de Windows</p>
                <p className="mt-1 text-xs text-slate-400">
                  Haz clic abajo en el botón Inicio resaltado para comenzar
                </p>
              </div>
              <div className="rounded-lg bg-slate-950/90 border border-slate-800 px-3 py-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-md bg-[#C43E1C] px-3 py-1.5 text-xs font-semibold text-white ring-2 ring-orange-300/70 hover:bg-[#A93215] transition"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  Inicio
                </button>
                <div className="flex-1 rounded bg-slate-900 px-3 py-1.5 text-xs text-slate-400 flex items-center gap-2">
                  <Search className="h-3.5 w-3.5" />
                  <span>Buscar aplicaciones...</span>
                </div>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="flex-1 rounded-xl bg-slate-800 border border-slate-700 p-5 flex flex-col justify-center gap-4">
              <div className="rounded-lg bg-slate-950 border border-slate-700 px-3.5 py-2.5 flex items-center gap-2.5 text-sm text-white">
                <Search className="h-4 w-4 text-[#E85D38]" />
                <span className="font-mono">PowerPoint</span>
                <span className="w-0.5 h-4 bg-[#E85D38]" />
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center justify-between rounded-xl bg-slate-900/90 border-2 border-[#E85D38] p-3.5 text-left hover:bg-slate-900 transition"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={ASSETS.appIcon}
                    alt="Icono de PowerPoint"
                    referrerPolicy="no-referrer"
                    className="h-11 w-11 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-white">PowerPoint</p>
                    <p className="text-xs text-slate-400">Aplicación · Mejor coincidencia</p>
                  </div>
                </div>
                <span className="rounded-md bg-[#C43E1C] px-3 py-1.5 text-xs font-semibold text-white">
                  Abrir
                </span>
              </button>
            </div>
          )}

          {currentStep === 2 && (
            <div className="flex-1 rounded-xl bg-white text-slate-900 border border-slate-300 overflow-hidden flex">
              <div className="w-24 bg-[#B7472A] text-white p-3 text-xs space-y-2 hidden sm:block">
                <div className="font-bold pb-2 border-b border-white/20">PowerPoint</div>
                <div className="rounded bg-white/20 px-2 py-1 font-medium">Inicio</div>
                <div className="px-2 py-1 text-white/80">Nuevo</div>
                <div className="px-2 py-1 text-white/80">Abrir</div>
              </div>
              <div className="flex-1 p-4 flex flex-col justify-center">
                <p className="text-xs font-semibold text-slate-500 mb-3">
                  Selecciona cómo iniciar:
                </p>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="rounded-lg border-2 border-[#C43E1C] bg-[#FEF2EE] p-3 text-left hover:bg-[#FCE3DA] transition"
                  >
                    <div className="aspect-video rounded bg-white border border-slate-200 flex items-center justify-center">
                      <Plus className="h-5 w-5 text-[#C43E1C]" />
                    </div>
                    <p className="mt-2 text-[11px] font-bold text-slate-900">
                      Presentación en blanco
                    </p>
                  </button>
                  <div className="rounded-lg border border-slate-200 p-3 opacity-80">
                    <div className="aspect-video rounded bg-slate-900" />
                    <p className="mt-2 text-[11px] font-medium text-slate-600">Tema Ejecutivo</p>
                  </div>
                  <div className="rounded-lg border border-slate-200 p-3 opacity-80">
                    <div className="aspect-video rounded bg-blue-900" />
                    <p className="mt-2 text-[11px] font-medium text-slate-600">Tema Académico</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="flex-1 rounded-xl bg-white text-slate-900 border border-slate-300 p-5 flex flex-col justify-center">
              <div className="mx-auto w-full max-w-sm aspect-video rounded-lg border border-slate-300 shadow-xs p-5 flex flex-col justify-center bg-slate-50">
                <div className="border-2 border-dashed border-[#C43E1C] rounded-md px-3 py-2 bg-white">
                  <p className="font-display font-bold text-base text-slate-900">
                    Mi Primera Presentación
                  </p>
                </div>
                <div className="mt-2.5 border border-dashed border-slate-300 rounded-md px-3 py-1.5 bg-white">
                  <p className="text-xs text-slate-500">Elaborado por Estudiante · 2026</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                <span>¡Entorno listo para diseñar y guardar con Ctrl + G!</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Explanation & Controls */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#C43E1C] dark:text-[#E85D38]">
              Paso 0{stepData.step} · {stepData.subtitle}
            </p>
            <h4 className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100">
              {stepData.title}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {stepData.description}
            </p>
            <div className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">Nota útil: </strong>
              {stepData.visualHint}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
              disabled={currentStep === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] px-4 py-2 text-xs font-semibold text-white transition-colors"
            >
              <span>{stepData.actionLabel}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
