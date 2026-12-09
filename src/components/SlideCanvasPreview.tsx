import React from 'react';
import { motion } from 'motion/react';
import type { SlideItem, SlideTheme } from '../types/course';
import { SLIDE_THEMES } from '../data/courseData';

interface SlideCanvasPreviewProps {
  slide: SlideItem;
  themeId: string;
  slideNumber?: number;
  totalSlides?: number;
  animationKey?: string | number;
  compact?: boolean;
}

export const SlideCanvasPreview: React.FC<SlideCanvasPreviewProps> = ({
  slide,
  themeId,
  slideNumber,
  totalSlides,
  animationKey,
  compact = false,
}) => {
  const theme: SlideTheme =
    SLIDE_THEMES.find((t) => t.id === themeId) || SLIDE_THEMES[0];

  const getTransitionInitial = () => {
    switch (slide.transition) {
      case 'desvanecer':
        return { opacity: 0 };
      case 'empujar':
        return { opacity: 0, x: 24 };
      case 'transformar':
        return { opacity: 0, scale: 0.96 };
      default:
        return { opacity: 1 };
    }
  };

  const getItemAnim = (delayIndex: number) => {
    const delay = slide.animation === 'ninguna' ? 0 : 0.08 * delayIndex;
    switch (slide.animation) {
      case 'aparecer':
        return {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.25, delay },
        };
      case 'desplazar':
        return {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.28, delay },
        };
      case 'zoom':
        return {
          initial: { opacity: 0, scale: 0.94 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.28, delay },
        };
      default:
        return {
          initial: { opacity: 1 },
          animate: { opacity: 1 },
          transition: { duration: 0 },
        };
    }
  };

  const cleanBullets = slide.bullets.filter((b) => b.trim().length > 0);
  const pad = compact ? 'p-4' : 'p-6 sm:p-10';

  return (
    <motion.div
      key={`${slide.id}-${slide.layout}-${slide.transition}-${slide.animation}-${animationKey ?? ''}`}
      initial={getTransitionInitial()}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`relative aspect-video w-full rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm select-none flex flex-col justify-between ${theme.bgClass} ${theme.textClass} ${pad}`}
    >
      {/* Subtle geometric accent top strip */}
      <div
        className="absolute top-0 left-0 right-0 h-1.5"
        style={{ backgroundColor: theme.accentHex }}
      />

      {/* Layout: PORTADA */}
      {slide.layout === 'portada' && (
        <div className="my-auto max-w-2xl">
          {slide.accentNote && (
            <motion.p
              {...getItemAnim(0)}
              className="text-xs font-semibold tracking-wide"
              style={{ color: theme.accentHex }}
            >
              {slide.accentNote}
            </motion.p>
          )}
          <motion.h2
            {...getItemAnim(1)}
            className={`mt-2 font-display font-extrabold leading-tight ${
              compact ? 'text-lg' : 'text-2xl sm:text-4xl'
            }`}
          >
            {slide.title || 'Título principal de tu presentación'}
          </motion.h2>
          <motion.p
            {...getItemAnim(2)}
            className={`mt-3 ${theme.subTextClass} ${
              compact ? 'text-xs' : 'text-sm sm:text-base'
            }`}
          >
            {slide.subtitle || 'Subtítulo descriptivo · Nombre del expositor'}
          </motion.p>
          {cleanBullets.length > 0 && !compact && (
            <motion.div
              {...getItemAnim(3)}
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium opacity-80"
            >
              {cleanBullets.slice(0, 3).map((b, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <span aria-hidden="true">·</span>}
                  <span>{b}</span>
                </React.Fragment>
              ))}
            </motion.div>
          )}
        </div>
      )}

      {/* Layout: CONTENIDO */}
      {slide.layout === 'contenido' && (
        <div className="flex-1 flex flex-col justify-center">
          <motion.h3
            {...getItemAnim(0)}
            className={`font-display font-bold leading-snug ${
              compact ? 'text-base' : 'text-xl sm:text-3xl'
            }`}
          >
            {slide.title || 'Título de la diapositiva'}
          </motion.h3>
          {slide.subtitle && (
            <motion.p
              {...getItemAnim(1)}
              className={`mt-1 ${theme.subTextClass} ${compact ? 'text-[11px]' : 'text-xs sm:text-sm'}`}
            >
              {slide.subtitle}
            </motion.p>
          )}
          <ul className={`mt-4 space-y-2.5 ${compact ? 'text-[11px]' : 'text-xs sm:text-base'}`}>
            {cleanBullets.slice(0, 5).map((b, idx) => (
              <motion.li
                key={idx}
                {...getItemAnim(idx + 2)}
                className="flex items-start gap-3"
              >
                <span
                  className="mt-1.5 h-2 w-2 rounded-xs shrink-0"
                  style={{ backgroundColor: theme.accentHex }}
                />
                <span className="leading-snug">{b}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      )}

      {/* Layout: DOS COLUMNAS */}
      {slide.layout === 'dos_columnas' && (
        <div className="flex-1 flex flex-col justify-center">
          <motion.h3
            {...getItemAnim(0)}
            className={`font-display font-bold ${compact ? 'text-base' : 'text-xl sm:text-2xl'}`}
          >
            {slide.title || 'Comparativa en dos columnas'}
          </motion.h3>
          {slide.subtitle && (
            <p className={`mt-1 ${theme.subTextClass} ${compact ? 'text-[10px]' : 'text-xs sm:text-sm'}`}>
              {slide.subtitle}
            </p>
          )}
          <div className="mt-4 grid grid-cols-2 gap-4">
            <motion.div
              {...getItemAnim(1)}
              className="rounded-lg p-3 sm:p-4 border border-current/10"
              style={{ backgroundColor: theme.surfaceBg }}
            >
              <p
                className="text-xs font-bold mb-2"
                style={{ color: theme.accentHex }}
              >
                Columna A
              </p>
              <ul className={`space-y-1.5 ${compact ? 'text-[10px]' : 'text-xs sm:text-sm'}`}>
                {cleanBullets.slice(0, Math.ceil(cleanBullets.length / 2)).map((b, i) => (
                  <li key={i} className="leading-snug">
                    • {b}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              {...getItemAnim(2)}
              className="rounded-lg p-3 sm:p-4 border border-current/10"
              style={{ backgroundColor: theme.surfaceBg }}
            >
              <p
                className="text-xs font-bold mb-2"
                style={{ color: theme.accentHex }}
              >
                Columna B
              </p>
              <ul className={`space-y-1.5 ${compact ? 'text-[10px]' : 'text-xs sm:text-sm'}`}>
                {cleanBullets.slice(Math.ceil(cleanBullets.length / 2)).map((b, i) => (
                  <li key={i} className="leading-snug">
                    • {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      )}

      {/* Layout: DATOS */}
      {slide.layout === 'datos' && (
        <div className="flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-12 gap-4 items-center">
            <div className="col-span-5">
              <motion.p
                {...getItemAnim(0)}
                className="font-mono text-xs font-semibold"
                style={{ color: theme.accentHex }}
              >
                {slide.accentNote || 'Indicador principal'}
              </motion.p>
              <motion.h3
                {...getItemAnim(1)}
                className={`mt-1 font-display font-bold leading-tight ${
                  compact ? 'text-sm' : 'text-lg sm:text-2xl'
                }`}
              >
                {slide.title || 'Datos y resultados'}
              </motion.h3>
              <p className={`mt-2 ${theme.subTextClass} ${compact ? 'text-[10px]' : 'text-xs sm:text-sm'}`}>
                {slide.subtitle}
              </p>
            </div>
            <div className="col-span-7 space-y-3">
              {(cleanBullets.length ? cleanBullets.slice(0, 4) : ['Fase 1: 35%', 'Fase 2: 65%', 'Fase 3: 90%']).map(
                (item, idx) => {
                  const pctMatch = item.match(/(\d{1,3})\s*%/);
                  const pct = pctMatch
                    ? Math.min(100, Math.max(15, Number(pctMatch[1])))
                    : Math.min(95, 35 + idx * 24);
                  return (
                    <motion.div key={idx} {...getItemAnim(idx + 2)}>
                      <div className="flex justify-between text-[11px] sm:text-xs font-medium mb-1">
                        <span className="truncate pr-2">{item}</span>
                        <span className="font-mono tabular-nums">{pct}%</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-current/10 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: theme.accentHex,
                            opacity: 0.6 + idx * 0.14,
                          }}
                        />
                      </div>
                    </motion.div>
                  );
                }
              )}
            </div>
          </div>
        </div>
      )}

      {/* Layout: LINEA DE TIEMPO */}
      {slide.layout === 'linea_tiempo' && (
        <div className="flex-1 flex flex-col justify-center">
          <motion.h3
            {...getItemAnim(0)}
            className={`font-display font-bold ${compact ? 'text-base' : 'text-xl sm:text-2xl'}`}
          >
            {slide.title || 'Cronograma de pasos'}
          </motion.h3>
          <p className={`mt-1 ${theme.subTextClass} ${compact ? 'text-[10px]' : 'text-xs sm:text-sm'}`}>
            {slide.subtitle}
          </p>
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {cleanBullets.slice(0, 4).map((step, idx) => (
              <motion.div
                key={idx}
                {...getItemAnim(idx + 1)}
                className="rounded-lg p-3 border border-current/10"
                style={{ backgroundColor: theme.surfaceBg }}
              >
                <div
                  className="font-mono text-xs font-bold tabular-nums"
                  style={{ color: theme.accentHex }}
                >
                  0{idx + 1}
                </div>
                <p className={`mt-1.5 leading-snug ${compact ? 'text-[10px]' : 'text-xs'}`}>
                  {step}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Layout: CIERRE */}
      {slide.layout === 'cierre' && (
        <div className="my-auto text-center max-w-xl mx-auto">
          {slide.accentNote && (
            <motion.p
              {...getItemAnim(0)}
              className="text-xs font-semibold"
              style={{ color: theme.accentHex }}
            >
              {slide.accentNote}
            </motion.p>
          )}
          <motion.h2
            {...getItemAnim(1)}
            className={`mt-2 font-display font-extrabold leading-tight ${
              compact ? 'text-base' : 'text-2xl sm:text-3xl'
            }`}
          >
            {slide.title || 'Gracias por su atención'}
          </motion.h2>
          <motion.p
            {...getItemAnim(2)}
            className={`mt-2.5 ${theme.subTextClass} ${compact ? 'text-[11px]' : 'text-sm sm:text-base'}`}
          >
            {slide.subtitle}
          </motion.p>
          {cleanBullets.length > 0 && (
            <motion.div
              {...getItemAnim(3)}
              className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs opacity-80"
            >
              {cleanBullets.slice(0, 3).map((b, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <span aria-hidden="true">·</span>}
                  <span>{b}</span>
                </React.Fragment>
              ))}
            </motion.div>
          )}
        </div>
      )}

      {/* Footer of Slide */}
      <div className="pt-2 flex items-center justify-between text-[10px] sm:text-[11px] opacity-60">
        <span className="truncate">{slide.accentNote || 'AULA POWER POINT'}</span>
        {slideNumber !== undefined && totalSlides !== undefined && (
          <span className="font-mono tabular-nums shrink-0">
            {slideNumber} / {totalSlides}
          </span>
        )}
      </div>
    </motion.div>
  );
};
