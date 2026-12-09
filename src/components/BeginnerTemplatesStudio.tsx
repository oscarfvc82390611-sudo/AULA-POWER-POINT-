import React, { useState } from 'react';
import { Play, RotateCcw, CheckCircle2, AlertCircle, X, Plus, Trash2 } from 'lucide-react';
import { BEGINNER_TEMPLATES, SLIDE_LAYOUTS, SLIDE_THEMES } from '../data/courseData';
import type { SlideItem } from '../types/course';
import { SlideCanvasPreview } from './SlideCanvasPreview';

export const BeginnerTemplatesStudio: React.FC = () => {
  const [selectedTemplateId, setSelectedTemplateId] = useState(BEGINNER_TEMPLATES[0].id);
  const [themeId, setThemeId] = useState(BEGINNER_TEMPLATES[0].themeId);
  const [slide, setSlide] = useState<SlideItem>({ ...BEGINNER_TEMPLATES[0].slide });
  const [replayKey, setReplayKey] = useState(0);
  const [presentMode, setPresentMode] = useState(false);

  const loadTemplate = (tplId: string) => {
    const found = BEGINNER_TEMPLATES.find((t) => t.id === tplId);
    if (!found) return;
    setSelectedTemplateId(found.id);
    setThemeId(found.themeId);
    setSlide({ ...found.slide, bullets: [...found.slide.bullets] });
    setReplayKey((k) => k + 1);
  };

  const updateBullet = (idx: number, val: string) => {
    const next = [...slide.bullets];
    next[idx] = val;
    setSlide({ ...slide, bullets: next });
  };

  const addBullet = () => {
    if (slide.bullets.length >= 6) return;
    setSlide({ ...slide, bullets: [...slide.bullets, 'Nueva idea concisa'] });
  };

  const removeBullet = (idx: number) => {
    setSlide({ ...slide, bullets: slide.bullets.filter((_, i) => i !== idx) });
  };

  // Real-time design coach feedback
  const titleWords = slide.title.trim().split(/\s+/).filter(Boolean).length;
  const nonEmptyBullets = slide.bullets.filter((b) => b.trim().length > 0);
  const tooLongBullet = nonEmptyBullets.some((b) => b.split(/\s+/).length > 14);
  const goodDesign = titleWords >= 2 && titleWords <= 10 && nonEmptyBullets.length <= 5 && !tooLongBullet;

  return (
    <div className="space-y-6">
      {/* Template Picker Strip */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Plantillas interactivas para principiantes
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Elige una plantilla, edita los textos y prueba la vista previa con animaciones
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {BEGINNER_TEMPLATES.map((tpl) => {
            const active = tpl.id === selectedTemplateId;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => loadTemplate(tpl.id)}
                className={`rounded-xl border p-3 text-left transition-colors ${
                  active
                    ? 'border-[#C43E1C] bg-[#FEF2EE] dark:border-[#E85D38] dark:bg-[#2A1612]'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {tpl.category}
                </p>
                <p className="mt-1 text-xs font-bold text-slate-900 dark:text-slate-100 line-clamp-2">
                  {tpl.name}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-zone Interactive Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Stage: Live Slide Preview */}
        <div className="lg:col-span-7 space-y-4">
          <SlideCanvasPreview
            slide={slide}
            themeId={themeId}
            slideNumber={1}
            totalSlides={1}
            animationKey={replayKey}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] px-4 py-3">
            <div className="flex items-center gap-2 text-xs">
              {goodDesign ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="font-medium text-emerald-700 dark:text-emerald-300">
                    Diseño equilibrado: título conciso y viñetas legibles.
                  </span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span className="font-medium text-amber-700 dark:text-amber-300">
                    Consejo: mantén el título entre 2 y 10 palabras y evita viñetas muy largas.
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setReplayKey((k) => k + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Probar animación
              </button>
              <button
                type="button"
                onClick={() => setPresentMode(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Presentar (F5)
              </button>
            </div>
          </div>
        </div>

        {/* Right Controls Deck */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-5 space-y-4">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Personaliza tu diapositiva
          </h4>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Diseño (Layout)
              </label>
              <select
                value={slide.layout}
                onChange={(e) =>
                  setSlide({ ...slide, layout: e.target.value as SlideItem['layout'] })
                }
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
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
                Tema visual
              </label>
              <select
                value={themeId}
                onChange={(e) => setThemeId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
              >
                {SLIDE_THEMES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Título principal
            </label>
            <input
              type="text"
              maxLength={90}
              value={slide.title}
              onChange={(e) => setSlide({ ...slide, title: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Subtítulo o idea de apoyo
            </label>
            <input
              type="text"
              maxLength={120}
              value={slide.subtitle}
              onChange={(e) => setSlide({ ...slide, subtitle: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Puntos clave ({slide.bullets.length}/6)
              </label>
              {slide.bullets.length < 6 && (
                <button
                  type="button"
                  onClick={addBullet}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C43E1C] dark:text-[#E85D38] hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Agregar punto
                </button>
              )}
            </div>
            <div className="space-y-2">
              {slide.bullets.map((b, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    maxLength={110}
                    value={b}
                    onChange={(e) => updateBullet(idx, e.target.value)}
                    className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                  />
                  {slide.bullets.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeBullet(idx)}
                      aria-label="Eliminar punto"
                      className="rounded-lg p-1.5 text-slate-400 hover:text-red-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Transición
              </label>
              <select
                value={slide.transition}
                onChange={(e) => {
                  setSlide({
                    ...slide,
                    transition: e.target.value as SlideItem['transition'],
                  });
                  setReplayKey((k) => k + 1);
                }}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
              >
                <option value="ninguna">Ninguna</option>
                <option value="desvanecer">Desvanecer</option>
                <option value="empujar">Empujar</option>
                <option value="transformar">Transformación</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Animación de entrada
              </label>
              <select
                value={slide.animation}
                onChange={(e) => {
                  setSlide({
                    ...slide,
                    animation: e.target.value as SlideItem['animation'],
                  });
                  setReplayKey((k) => k + 1);
                }}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
              >
                <option value="ninguna">Ninguna</option>
                <option value="aparecer">Aparecer</option>
                <option value="desplazar">Desplazar hacia arriba</option>
                <option value="zoom">Zoom sutil</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Presentation Modal */}
      {presentMode && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 flex flex-col items-center justify-center p-4 sm:p-10">
          <div className="w-full max-w-5xl space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Modo Presentación (F5) · AULA POWER POINT</span>
              <button
                type="button"
                onClick={() => setPresentMode(false)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-1.5 text-white font-semibold"
              >
                <X className="h-4 w-4" />
                Salir (Esc)
              </button>
            </div>
            <SlideCanvasPreview
              slide={slide}
              themeId={themeId}
              slideNumber={1}
              totalSlides={1}
              animationKey={replayKey + 100}
            />
          </div>
        </div>
      )}
    </div>
  );
};
