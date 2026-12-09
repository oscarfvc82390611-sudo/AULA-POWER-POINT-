import React, { useEffect, useMemo, useState } from 'react';
import { Keyboard, CheckCircle2, RotateCcw, Zap, Trophy } from 'lucide-react';
import { SHORTCUTS_CATALOG } from '../data/courseData';
import type { ShortcutItem, ShortcutProgressRecord } from '../types/course';

interface ShortcutsLabProps {
  shortcutProgress: ShortcutProgressRecord;
  onUpdateProgress: (next: ShortcutProgressRecord) => void;
}

const CATEGORIES = ['Todos', 'Archivo', 'Diapositivas', 'Edición', 'Formato', 'Presentación'] as const;

export const ShortcutsLab: React.FC<ShortcutsLabProps> = ({
  shortcutProgress,
  onUpdateProgress,
}) => {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('Todos');
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [trainerActive, setTrainerActive] = useState(false);
  const [feedback, setFeedback] = useState<'idle' | 'hit' | 'miss'>('idle');
  const [streak, setStreak] = useState(0);
  const [totalTries, setTotalTries] = useState(0);
  const [totalHits, setTotalHits] = useState(0);

  const filteredList = useMemo(() => {
    if (filter === 'Todos') return SHORTCUTS_CATALOG;
    return SHORTCUTS_CATALOG.filter((s) => s.category === filter);
  }, [filter]);

  const currentChallenge: ShortcutItem =
    SHORTCUTS_CATALOG[practiceIndex % SHORTCUTS_CATALOG.length];

  const registerHit = (item: ShortcutItem) => {
    const nextStreak = streak + 1;
    const nextHits = totalHits + 1;
    const nextTries = totalTries + 1;
    setStreak(nextStreak);
    setTotalHits(nextHits);
    setTotalTries(nextTries);
    setFeedback('hit');

    const completedSet = new Set(shortcutProgress.completedIds);
    completedSet.add(item.id);

    onUpdateProgress({
      completedIds: Array.from(completedSet),
      bestStreak: Math.max(shortcutProgress.bestStreak, nextStreak),
      accuracy: Math.round((nextHits / nextTries) * 100),
    });

    window.setTimeout(() => {
      setFeedback('idle');
      setPracticeIndex((i) => (i + 1) % SHORTCUTS_CATALOG.length);
    }, 650);
  };

  const registerMiss = () => {
    const nextTries = totalTries + 1;
    setStreak(0);
    setTotalTries(nextTries);
    setFeedback('miss');
    onUpdateProgress({
      ...shortcutProgress,
      accuracy: nextTries > 0 ? Math.round((totalHits / nextTries) * 100) : 100,
    });
  };

  // Real keyboard capture when trainer is active
  useEffect(() => {
    if (!trainerActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore standalone modifier keys
      if (['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) return;

      const needsCtrl = currentChallenge.keys.includes('Control');
      const needsShift = currentChallenge.keys.includes('Shift');
      const targetKey = currentChallenge.keys[currentChallenge.keys.length - 1].toLowerCase();
      const pressedKey = e.key.toLowerCase();

      const hasCtrl = e.ctrlKey || e.metaKey;
      const hasShift = e.shiftKey;

      // Prevent browser save/print/bookmark during active shortcut training
      if (hasCtrl || e.key === 'F5') {
        e.preventDefault();
      }

      if (hasCtrl === needsCtrl && hasShift === needsShift && pressedKey === targetKey) {
        registerHit(currentChallenge);
      } else {
        registerMiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  // Virtual touch choices for mobile/tablet or quick click testing
  const touchOptions = useMemo(() => {
    const others = SHORTCUTS_CATALOG.filter((s) => s.id !== currentChallenge.id).slice(0, 3);
    const pool = [currentChallenge, ...others];
    // Deterministic reorder based on practiceIndex
    const shift = practiceIndex % pool.length;
    return [...pool.slice(shift), ...pool.slice(0, shift)];
  }, [currentChallenge, practiceIndex]);

  const masteredCount = shortcutProgress.completedIds.length;

  return (
    <div className="space-y-8">
      {/* Live Shortcut Trainer */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF2EE] dark:bg-[#2A1612] text-[#C43E1C] dark:text-[#E85D38]">
              <Keyboard className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Entrenador Práctico de Comandos Rápidos
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Presiona las teclas reales en tu teclado o toca la combinación correcta si estás en celular
              </p>
            </div>
          </div>

          <div className="flex items-center gap-5 text-xs tabular-nums">
            <div>
              <span className="text-slate-500 dark:text-slate-400">Dominados: </span>
              <strong className="font-mono text-slate-900 dark:text-white">
                {masteredCount}/{SHORTCUTS_CATALOG.length}
              </strong>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Mejor racha: </span>
              <strong className="font-mono text-slate-900 dark:text-white">
                {shortcutProgress.bestStreak}
              </strong>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Precisión: </span>
              <strong className="font-mono text-slate-900 dark:text-white">
                {shortcutProgress.accuracy}%
              </strong>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-6">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Reto {practiceIndex + 1} de {SHORTCUTS_CATALOG.length} · {currentChallenge.category}</span>
              <span className="font-mono tabular-nums">Racha actual: {streak}</span>
            </div>

            <h4 className="mt-3 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {currentChallenge.action}
            </h4>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {currentChallenge.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setTrainerActive((a) => !a)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  trainerActive
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-[#C43E1C] text-white hover:bg-[#A93215]'
                }`}
              >
                <Zap className="h-4 w-4" />
                {trainerActive ? 'Captura de teclado activa (presiona el atajo)' : 'Activar captura de teclado real'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setFeedback('idle');
                  setPracticeIndex((i) => (i + 1) % SHORTCUTS_CATALOG.length);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Saltar reto
              </button>
            </div>

            {feedback === 'hit' && (
              <p className="mt-4 text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" />
                ¡Correcto! {currentChallenge.keyComboDisplay} dominado.
              </p>
            )}
            {feedback === 'miss' && (
              <p className="mt-4 text-xs font-semibold text-amber-700 dark:text-amber-400">
                Casi: la combinación para &ldquo;{currentChallenge.action}&rdquo; es{' '}
                <kbd className="font-mono font-bold">{currentChallenge.keyComboDisplay}</kbd>. Inténtalo de nuevo.
              </p>
            )}
          </div>

          {/* Touch / Clickable Keyboard Pad (for mobile + desktop quick practice) */}
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Teclado táctil rápido (elige el comando correcto):
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {touchOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    if (opt.id === currentChallenge.id) {
                      registerHit(currentChallenge);
                    } else {
                      registerMiss();
                    }
                  }}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#C43E1C] dark:hover:border-[#E85D38] px-4 py-4 text-center transition-colors"
                >
                  <kbd className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                    {opt.keyComboDisplay}
                  </kbd>
                </button>
              ))}
            </div>
            {masteredCount === SHORTCUTS_CATALOG.length && (
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3 text-xs font-semibold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                <Trophy className="h-4 w-4 shrink-0" />
                <span>¡Felicidades! Has practicado todos los comandos rápidos de PowerPoint.</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Full Categorized Reference Table */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Guía completa de comandos rápidos de PowerPoint
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Filtra por categoría para estudiar cada atajo con su ejemplo de uso real
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                  filter === cat
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredList.map((sc) => {
            const done = shortcutProgress.completedIds.includes(sc.id);
            return (
              <div
                key={sc.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <kbd className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131C2E] px-2.5 py-1 font-mono text-xs font-bold text-[#C43E1C] dark:text-[#E85D38]">
                      {sc.keyComboDisplay}
                    </kbd>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {sc.category}
                    </span>
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {sc.action}
                  </h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {sc.description}
                  </p>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-slate-500 dark:text-slate-400 truncate">
                    {sc.example}
                  </span>
                  {done && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
