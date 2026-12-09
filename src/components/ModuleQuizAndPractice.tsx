import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  ClipboardCheck,
  Wrench,
  ArrowRight,
} from 'lucide-react';
import type { CourseModule, ModuleProgressRecord } from '../types/course';

interface ModuleQuizAndPracticeProps {
  module: CourseModule;
  progress: ModuleProgressRecord;
  onPracticeComplete: () => void;
  onQuizSubmit: (score: number, passed: boolean) => void;
  onNextModule?: () => void;
}

export const ModuleQuizAndPractice: React.FC<ModuleQuizAndPracticeProps> = ({
  module,
  progress,
  onPracticeComplete,
  onQuizSubmit,
  onNextModule,
}) => {
  // Practical task state
  const [selectedSequence, setSelectedSequence] = useState<string[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<string>('');
  const [practiceStatus, setPracticeStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Quiz state (dropdown + true/false)
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [lastScore, setLastScore] = useState<number | null>(null);

  // Shuffled visual items for sequence task
  const [displayItems, setDisplayItems] = useState(module.practicalTask.items);

  useEffect(() => {
    setSelectedSequence([]);
    setSelectedChoice('');
    setPracticeStatus(progress.practiceCompleted ? 'correct' : 'idle');
    setAnswers({});
    setSubmitted(false);
    setLastScore(null);

    if (module.practicalTask.type === 'sequence') {
      const items = [...module.practicalTask.items];
      // deterministic readable scramble so user actively orders them
      setDisplayItems([items[2], items[0], items[3], items[1]].filter(Boolean));
    } else {
      setDisplayItems(module.practicalTask.items);
    }
  }, [module.id, progress.practiceCompleted, module.practicalTask.items, module.practicalTask.type]);

  const handleToggleSequence = (itemId: string) => {
    if (practiceStatus === 'correct') return;
    if (selectedSequence.includes(itemId)) {
      setSelectedSequence(selectedSequence.filter((id) => id !== itemId));
    } else {
      setSelectedSequence([...selectedSequence, itemId]);
    }
    setPracticeStatus('idle');
  };

  const verifyPractice = () => {
    const task = module.practicalTask;
    if (task.type === 'sequence' && Array.isArray(task.correctOrderOrId)) {
      const isOk =
        selectedSequence.length === task.correctOrderOrId.length &&
        selectedSequence.every((id, idx) => id === task.correctOrderOrId[idx]);
      if (isOk) {
        setPracticeStatus('correct');
        onPracticeComplete();
      } else {
        setPracticeStatus('wrong');
      }
    } else {
      if (selectedChoice === task.correctOrderOrId) {
        setPracticeStatus('correct');
        onPracticeComplete();
      } else {
        setPracticeStatus('wrong');
      }
    }
  };

  const allAnswered = module.quiz.every((q) => Boolean(answers[q.id]));

  const handleGradeQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered) return;
    let correct = 0;
    module.quiz.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        correct += 1;
      }
    });
    const score = Math.round((correct / module.quiz.length) * 100);
    const passed = score >= 70;
    setLastScore(score);
    setSubmitted(true);
    onQuizSubmit(score, passed);
  };

  const resetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
    setLastScore(null);
  };

  return (
    <div className="space-y-8">
      {/* 1. Practical Exercise */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <Wrench className="h-5 w-5 text-[#C43E1C] dark:text-[#E85D38]" />
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Ejercicio práctico del Módulo {module.number}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {module.practicalTask.title}
              </p>
            </div>
          </div>
          {progress.practiceCompleted && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              Práctica aprobada
            </span>
          )}
        </div>

        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
          {module.practicalTask.instruction}
        </p>

        {module.practicalTask.type === 'sequence' ? (
          <div className="mt-4 space-y-2.5">
            {displayItems.map((item) => {
              const orderIndex = selectedSequence.indexOf(item.id);
              const isSelected = orderIndex !== -1;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleToggleSequence(item.id)}
                  className={`w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                    isSelected
                      ? 'border-[#C43E1C] bg-[#FEF2EE] dark:border-[#E85D38] dark:bg-[#2A1612] text-slate-900 dark:text-slate-100'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 hover:border-slate-400'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs font-bold tabular-nums shrink-0">
                    {isSelected ? `Orden #${orderIndex + 1}` : 'Seleccionar'}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-2.5">
            {displayItems.map((item) => {
              const active = selectedChoice === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedChoice(item.id);
                    setPracticeStatus('idle');
                  }}
                  className={`w-full rounded-xl border px-4 py-3 text-left transition-colors ${
                    active
                      ? 'border-[#C43E1C] bg-[#FEF2EE] dark:border-[#E85D38] dark:bg-[#2A1612]'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 hover:border-slate-400'
                  }`}
                >
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.label}
                  </div>
                  {item.detail && (
                    <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {item.detail}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={verifyPractice}
              disabled={
                module.practicalTask.type === 'sequence'
                  ? selectedSequence.length !== displayItems.length
                  : !selectedChoice
              }
              className="rounded-lg bg-[#C43E1C] hover:bg-[#A93215] disabled:opacity-40 px-4 py-2 text-xs font-semibold text-white transition-colors"
            >
              Verificar ejercicio práctico
            </button>
            {module.practicalTask.type === 'sequence' && selectedSequence.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedSequence([]);
                  setPracticeStatus('idle');
                }}
                className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Reiniciar orden
              </button>
            )}
          </div>

          {practiceStatus === 'correct' && (
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {module.practicalTask.successFeedback}
            </p>
          )}
          {practiceStatus === 'wrong' && (
            <p className="text-xs font-semibold text-red-600 dark:text-red-400 flex items-center gap-1.5">
              <XCircle className="h-4 w-4 shrink-0" />
              Aún no coincide. Revisa la lección e inténtalo de nuevo.
            </p>
          )}
        </div>
      </section>

      {/* 2. Module Evaluation (Dropdown single-choice + True/False) */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <ClipboardCheck className="h-5 w-5 text-[#C43E1C] dark:text-[#E85D38]" />
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Evaluación del Módulo {module.number}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Listas desplegables de única respuesta y preguntas de Verdadero o Falso · Mínimo 70% para aprobar
              </p>
            </div>
          </div>
          {progress.attempts > 0 && (
            <div className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              Mejor nota: <strong className="text-slate-900 dark:text-white">{progress.quizScore}%</strong> · Intentos: {progress.attempts}
            </div>
          )}
        </div>

        <form onSubmit={handleGradeQuiz} className="mt-5 space-y-5">
          {module.quiz.map((q, idx) => {
            const userVal = answers[q.id] || '';
            const isCorrect = submitted && userVal === q.correctAnswer;
            const isWrong = submitted && userVal !== q.correctAnswer;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-4"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                  <span className="font-mono tabular-nums">Pregunta 0{idx + 1}</span>
                  <span>
                    {q.type === 'dropdown'
                      ? 'Lista desplegable · Única respuesta'
                      : 'Verdadero o Falso'}
                  </span>
                </div>

                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {q.prompt}
                </p>

                {q.type === 'dropdown' && q.options ? (
                  <div className="mt-3">
                    <select
                      value={userVal}
                      disabled={submitted}
                      onChange={(e) =>
                        setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      aria-label={`Respuesta para pregunta ${idx + 1}`}
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131C2E] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-[#C43E1C] focus:outline-none"
                    >
                      <option value="">— Selecciona una única respuesta —</option>
                      {q.options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div className="mt-3 grid grid-cols-2 gap-3 max-w-sm">
                    {(['Verdadero', 'Falso'] as const).map((tf) => {
                      const active = userVal === tf;
                      return (
                        <button
                          key={tf}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: tf }))
                          }
                          className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
                            active
                              ? 'border-[#C43E1C] bg-[#C43E1C] text-white'
                              : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131C2E] text-slate-700 dark:text-slate-200 hover:border-slate-400'
                          }`}
                        >
                          {tf}
                        </button>
                      );
                    })}
                  </div>
                )}

                {submitted && (
                  <div
                    className={`mt-3 rounded-lg px-3.5 py-2.5 text-xs flex items-start gap-2 ${
                      isCorrect
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                        : 'bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <strong>{isCorrect ? 'Correcto: ' : `Respuesta correcta: ${q.correctAnswer}. `}</strong>
                      {q.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            {!submitted ? (
              <button
                type="submit"
                disabled={!allAnswered}
                className="rounded-lg bg-[#C43E1C] hover:bg-[#A93215] disabled:opacity-40 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                Calificar evaluación
              </button>
            ) : (
              <div className="flex flex-wrap items-center justify-between w-full gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                    {lastScore}%
                  </span>
                  <span
                    className={`text-sm font-semibold ${
                      (lastScore ?? 0) >= 70
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {(lastScore ?? 0) >= 70
                      ? 'Módulo aprobado · Nota registrada en tu boletín'
                      : 'Necesitas al menos 70% para aprobar. ¡Intenta nuevamente!'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reintentar examen
                  </button>
                  {onNextModule && (lastScore ?? 0) >= 70 && (
                    <button
                      type="button"
                      onClick={onNextModule}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] px-4 py-2 text-xs font-semibold text-white"
                    >
                      Siguiente módulo
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </form>
      </section>
    </div>
  );
};
