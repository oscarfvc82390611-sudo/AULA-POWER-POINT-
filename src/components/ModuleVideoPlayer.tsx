import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Subtitles,
  CheckCircle2,
  SkipForward,
  FileDown,
  Keyboard,
  Layers,
  Sparkles,
  Monitor,
} from 'lucide-react';
import type { VideoChapter } from '../types/course';
import { ASSETS } from '../data/courseData';

interface ModuleVideoPlayerProps {
  moduleTitle: string;
  chapters: VideoChapter[];
  isCompleted: boolean;
  onComplete: () => void;
}

export const ModuleVideoPlayer: React.FC<ModuleVideoPlayerProps> = ({
  moduleTitle,
  chapters,
  isCompleted,
  onComplete,
}) => {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [speed, setSpeed] = useState<1 | 1.25 | 1.5>(1);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [showCaptions, setShowCaptions] = useState(true);

  const currentChapter = chapters[chapterIndex] || chapters[0];
  const progressPct = Math.min(100, (elapsed / currentChapter.durationSec) * 100);

  // Reset when module changes
  useEffect(() => {
    setChapterIndex(0);
    setIsPlaying(false);
    setElapsed(0);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [moduleTitle]);

  // Speech synthesis narration synced to playback
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    if (isPlaying && voiceEnabled) {
      const utter = new SpeechSynthesisUtterance(currentChapter.narration);
      utter.lang = 'es-ES';
      utter.rate = speed;
      window.speechSynthesis.speak(utter);
    }

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [isPlaying, voiceEnabled, chapterIndex, speed, currentChapter.narration]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.25 * speed;
        if (next >= currentChapter.durationSec) {
          if (chapterIndex < chapters.length - 1) {
            setChapterIndex((idx) => idx + 1);
            return 0;
          } else {
            setIsPlaying(false);
            onComplete();
            return currentChapter.durationSec;
          }
        }
        return next;
      });
    }, 250);

    return () => window.clearInterval(interval);
  }, [isPlaying, speed, currentChapter.durationSec, chapterIndex, chapters.length, onComplete]);

  const activePointIndex = Math.min(
    currentChapter.keyPoints.length - 1,
    Math.floor((progressPct / 100) * currentChapter.keyPoints.length)
  );

  const togglePlay = () => {
    if (elapsed >= currentChapter.durationSec) {
      setElapsed(0);
    }
    setIsPlaying((p) => !p);
  };

  const selectChapter = (idx: number) => {
    setChapterIndex(idx);
    setElapsed(0);
    setIsPlaying(true);
  };

  const formatTime = (sec: number) => {
    const s = Math.floor(sec);
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] overflow-hidden">
      {/* Video Stage */}
      <div className="relative aspect-video bg-slate-950 text-white overflow-hidden">
        <img
          src={ASSETS.videoSlides}
          alt={currentChapter.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/40" />

        {/* Animated Teaching Canvas Overlay */}
        <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-8">
          <div className="flex items-center justify-between gap-4 text-xs text-slate-300">
            <span className="font-medium truncate">
              Videoclase · Capítulo {chapterIndex + 1} de {chapters.length}
            </span>
            {isCompleted && (
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold shrink-0">
                <CheckCircle2 className="h-4 w-4" />
                Video completado
              </span>
            )}
          </div>

          {/* Center Dynamic Lesson Board */}
          <div className="my-auto grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-7 space-y-3">
              <h4 className="font-display text-xl sm:text-2xl font-bold text-white">
                {currentChapter.title}
              </h4>
              <div className="space-y-2">
                {currentChapter.keyPoints.map((kp, i) => {
                  const isActive = i === activePointIndex;
                  const isRevealed = i <= activePointIndex || !isPlaying;
                  return (
                    <div
                      key={kp}
                      className={`rounded-lg px-3.5 py-2.5 text-xs sm:text-sm transition-all duration-200 ${
                        isActive
                          ? 'bg-[#C43E1C] text-white font-medium translate-x-1'
                          : isRevealed
                          ? 'bg-white/10 text-slate-200'
                          : 'bg-white/5 text-slate-500'
                      }`}
                    >
                      <span className="font-mono mr-2 tabular-nums">0{i + 1}.</span>
                      {kp}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Visual Cue Card on Right */}
            <div className="hidden md:flex md:col-span-5 flex-col items-center justify-center rounded-xl bg-slate-900/90 border border-white/15 p-5 text-center">
              {currentChapter.visualType === 'export_formats' ? (
                <FileDown className="h-10 w-10 text-[#E85D38] mb-3" />
              ) : currentChapter.visualType === 'shortcuts_flow' ? (
                <Keyboard className="h-10 w-10 text-[#E85D38] mb-3" />
              ) : currentChapter.visualType === 'animations_demo' ? (
                <Sparkles className="h-10 w-10 text-[#E85D38] mb-3" />
              ) : currentChapter.visualType === 'slide_anatomy' ||
                currentChapter.visualType === 'ribbon_tour' ? (
                <Layers className="h-10 w-10 text-[#E85D38] mb-3" />
              ) : (
                <Monitor className="h-10 w-10 text-[#E85D38] mb-3" />
              )}
              <p className="text-xs font-semibold text-white">
                Demostración guiada de AULA POWER POINT
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                {isPlaying
                  ? voiceEnabled
                    ? 'Narración en español activa'
                    : 'Reproduciendo con subtítulos'
                  : 'Pulsa Reproducir para iniciar la videoclase'}
              </p>
              {!isPlaying && (
                <button
                  type="button"
                  onClick={togglePlay}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] px-4 py-2 text-xs font-semibold text-white transition-colors"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Reproducir clase
                </button>
              )}
            </div>
          </div>

          {/* Captions Bar */}
          {showCaptions && (
            <div className="rounded-lg bg-black/75 border border-white/10 px-4 py-2.5 text-xs sm:text-sm text-slate-100 leading-relaxed">
              {currentChapter.narration}
            </div>
          )}
        </div>
      </div>

      {/* Player Controls */}
      <div className="px-4 sm:px-5 py-3.5 bg-slate-50 dark:bg-slate-900/70 border-t border-slate-200 dark:border-slate-800 space-y-3">
        {/* Progress Bar */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums w-10">
            {formatTime(elapsed)}
          </span>
          <input
            type="range"
            min={0}
            max={currentChapter.durationSec}
            step={0.5}
            value={elapsed}
            onChange={(e) => setElapsed(Number(e.target.value))}
            aria-label="Progreso del video"
            className="flex-1 accent-[#C43E1C] cursor-pointer"
          />
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums w-10 text-right">
            {formatTime(currentChapter.durationSec)}
          </span>
        </div>

        {/* Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] px-3.5 py-2 text-xs font-semibold text-white transition-colors"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
              <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setElapsed(0);
                setIsPlaying(false);
              }}
              aria-label="Reiniciar capítulo"
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            {chapterIndex < chapters.length - 1 && (
              <button
                type="button"
                onClick={() => selectChapter(chapterIndex + 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <SkipForward className="h-3.5 w-3.5" />
                Siguiente tema
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setVoiceEnabled((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200"
            >
              {voiceEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{voiceEnabled ? 'Voz' : 'Silencio'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowCaptions((c) => !c)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                showCaptions
                  ? 'border-[#C43E1C] text-[#C43E1C] dark:border-[#E85D38] dark:text-[#E85D38] bg-[#FEF2EE] dark:bg-[#2A1612]'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Subtitles className="h-3.5 w-3.5" />
              <span>Subtítulos</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setSpeed((s) => (s === 1 ? 1.25 : s === 1.25 ? 1.5 : 1))
              }
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 tabular-nums"
            >
              {speed}x
            </button>
            {!isCompleted && (
              <button
                type="button"
                onClick={onComplete}
                className="rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 transition-colors"
              >
                Marcar visto
              </button>
            )}
          </div>
        </div>

        {/* Chapters Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          {chapters.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => selectChapter(idx)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                idx === chapterIndex
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-400'
              }`}
            >
              Tema {idx + 1}: {ch.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
