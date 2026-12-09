import React, { useState } from 'react';
import {
  Save,
  Undo2,
  Redo2,
  Play,
  PlusSquare,
  Image as ImageIcon,
  Shapes,
  Type,
  Palette,
  Sparkles,
  CheckCircle2,
  Keyboard,
} from 'lucide-react';
import { POWERPOINT_ZONES } from '../data/courseData';

const RIBBON_TABS = ['Archivo', 'Inicio', 'Insertar', 'Diseño', 'Transiciones', 'Animaciones', 'Presentación'] as const;
type RibbonTab = (typeof RIBBON_TABS)[number];

const RIBBON_TOOLS: Record<RibbonTab, { label: string; hint: string }[]> = {
  Archivo: [
    { label: 'Nuevo', hint: 'Presentación en blanco o plantilla' },
    { label: 'Guardar', hint: 'Guarda cambios (.pptx)' },
    { label: 'Exportar', hint: 'PDF, Video MP4 o Imágenes' },
    { label: 'Imprimir', hint: 'Documentos o diapositivas' },
  ],
  Inicio: [
    { label: 'Nueva diapositiva', hint: 'Atajo Ctrl + M' },
    { label: 'Diseño (Layout)', hint: 'Portada, 2 columnas, título' },
    { label: 'Fuente y Tamaño', hint: 'Tipo de letra, negrita, color' },
    { label: 'Párrafo y Viñetas', hint: 'Alineación y listas limpias' },
  ],
  Insertar: [
    { label: 'Imágenes', hint: 'Desde tu equipo o banco visual' },
    { label: 'Formas e Iconos', hint: 'Flechas, tarjetas y diagramas' },
    { label: 'SmartArt y Gráficos', hint: 'Procesos y barras de datos' },
    { label: 'Cuadro de texto', hint: 'Añade textos en cualquier zona' },
  ],
  Diseño: [
    { label: 'Temas visuales', hint: 'Aplica estilo coherente global' },
    { label: 'Variantes', hint: 'Cambia la paleta de color' },
    { label: 'Tamaño 16:9', hint: 'Panorámica estándar moderna' },
    { label: 'Formato de fondo', hint: 'Color sólido o degradado sutil' },
  ],
  Transiciones: [
    { label: 'Desvanecer', hint: 'Cambio suave y elegante' },
    { label: 'Empujar', hint: 'Desplazamiento fluido continuo' },
    { label: 'Transformación', hint: 'Anima objetos entre láminas' },
    { label: 'Duración', hint: 'Recomendado: 0.50 segundos' },
  ],
  Animaciones: [
    { label: 'Aparecer (Verde)', hint: 'Entrada limpia de elementos' },
    { label: 'Énfasis (Amarillo)', hint: 'Resalta un dato clave' },
    { label: 'Panel animación', hint: 'Controla orden y tiempos' },
    { label: 'Desencadenar', hint: 'Al hacer clic o con anterior' },
  ],
  Presentación: [
    { label: 'Desde el principio', hint: 'Atajo F5' },
    { label: 'Diapositiva actual', hint: 'Atajo Shift + F5' },
    { label: 'Modo Moderador', hint: 'Ve tus notas en pantalla privada' },
    { label: 'Ensayar intervalos', hint: 'Mide tu tiempo de exposición' },
  ],
};

interface PowerPointAnatomyProps {
  onExploreAll?: () => void;
}

export const PowerPointAnatomy: React.FC<PowerPointAnatomyProps> = ({ onExploreAll }) => {
  const [activeZoneId, setActiveZoneId] = useState<string>('ribbon');
  const [activeTab, setActiveTab] = useState<RibbonTab>('Inicio');
  const [visitedZones, setVisitedZones] = useState<string[]>(['ribbon']);
  const [zoom, setZoom] = useState<number>(85);

  const activeZone =
    POWERPOINT_ZONES.find((z) => z.id === activeZoneId) || POWERPOINT_ZONES[0];

  const selectZone = (id: string) => {
    setActiveZoneId(id);
    if (!visitedZones.includes(id)) {
      const next = [...visitedZones, id];
      setVisitedZones(next);
      if (next.length === POWERPOINT_ZONES.length && onExploreAll) {
        onExploreAll();
      }
    }
  };

  const zoneRing = (id: string) =>
    activeZoneId === id
      ? 'ring-2 ring-[#C43E1C] dark:ring-[#E85D38] ring-offset-1 ring-offset-white dark:ring-offset-slate-900'
      : 'hover:ring-1 hover:ring-[#C43E1C]/60';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left/Top Stage: Interactive Simulated Microsoft PowerPoint Window */}
      <div className="lg:col-span-8 flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-50 dark:bg-slate-900/60">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Explorador Interactivo de la Interfaz de PowerPoint
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Haz clic en cualquiera de los 7 números o zonas para inspeccionar su función
            </p>
          </div>
          <div className="text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
            Zonas exploradas: {visitedZones.length}/{POWERPOINT_ZONES.length}
          </div>
        </div>

        {/* Simulated PowerPoint Chrome */}
        <div className="p-4 bg-slate-100/80 dark:bg-[#0B1120] flex-1 flex flex-col gap-2">
          {/* Top Bar: Zone 1 (Quick Access) + Zone 2 (Title Bar) */}
          <div className="rounded-t-xl bg-[#B7472A] text-white px-3 py-2 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => selectZone('quick-access')}
              className={`flex items-center gap-2 rounded-md px-2 py-1 text-xs transition ${
                activeZoneId === 'quick-access' ? 'bg-white/25 ring-2 ring-white' : 'hover:bg-white/15'
              }`}
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#B7472A] font-bold text-[11px] tabular-nums">
                1
              </span>
              <Save className="h-3.5 w-3.5" />
              <Undo2 className="h-3.5 w-3.5" />
              <Redo2 className="h-3.5 w-3.5" />
              <Play className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => selectZone('title-bar')}
              className={`flex items-center gap-2 rounded-md px-3 py-1 text-xs font-medium transition ${
                activeZoneId === 'title-bar' ? 'bg-white/25 ring-2 ring-white' : 'hover:bg-white/15'
              }`}
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#B7472A] font-bold text-[11px] tabular-nums">
                2
              </span>
              <span>Mi_Primera_Presentacion.pptx — PowerPoint</span>
            </button>

            <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-white/80">
              <span>Autoguardado: Activo</span>
            </div>
          </div>

          {/* Zone 3: Ribbon */}
          <div
            onClick={() => selectZone('ribbon')}
            className={`rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#162033] p-2.5 cursor-pointer transition ${zoneRing(
              'ribbon'
            )}`}
          >
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-700">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C43E1C] text-white font-bold text-[11px] tabular-nums">
                3
              </span>
              {RIBBON_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTab(tab);
                    selectZone('ribbon');
                  }}
                  className={`px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    activeTab === tab
                      ? 'bg-[#C43E1C] text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {RIBBON_TOOLS[activeTab].map((tool) => (
                <div
                  key={tool.label}
                  className="rounded-md bg-slate-50 dark:bg-slate-900/70 px-2.5 py-2 border border-slate-200/70 dark:border-slate-800"
                >
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {tool.label}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {tool.hint}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Middle Workspace: Zone 4 (Thumbnails) + Zone 5 (Canvas) + Zone 6 (Notes) */}
          <div className="grid grid-cols-12 gap-2.5 flex-1 min-h-[260px]">
            {/* Zone 4: Thumbnails */}
            <button
              type="button"
              onClick={() => selectZone('thumbnails')}
              className={`col-span-4 sm:col-span-3 text-left rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#162033] p-2.5 flex flex-col gap-2 transition ${zoneRing(
                'thumbnails'
              )}`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#C43E1C] text-white font-bold text-[11px] tabular-nums">
                  4
                </span>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Miniaturas
                </span>
              </div>
              {[1, 2, 3].map((num) => (
                <div
                  key={num}
                  className={`rounded border p-1.5 ${
                    num === 1
                      ? 'border-[#C43E1C] bg-[#FEF2EE] dark:bg-[#2A1612]'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-slate-500 tabular-nums">{num}</span>
                    <div className="h-7 flex-1 rounded-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-1">
                      <div className="h-1.5 w-2/3 rounded-xs bg-slate-300 dark:bg-slate-600" />
                      <div className="mt-1 h-1 w-1/2 rounded-xs bg-slate-200 dark:bg-slate-700" />
                    </div>
                  </div>
                </div>
              ))}
            </button>

            {/* Right column: Zone 5 Canvas + Zone 6 Notes */}
            <div className="col-span-8 sm:col-span-9 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => selectZone('canvas')}
                className={`flex-1 text-left rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-200/70 dark:bg-slate-900 p-3 sm:p-5 flex flex-col items-center justify-center relative transition ${zoneRing(
                  'canvas'
                )}`}
              >
                <span className="absolute top-2.5 left-2.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#C43E1C] text-white font-bold text-[11px] tabular-nums">
                  5
                </span>
                <div
                  style={{ transform: `scale(${Math.max(0.72, Math.min(1.02, zoom / 92))})` }}
                  className="w-full max-w-md aspect-video rounded-md bg-white text-slate-900 shadow-sm border border-slate-300 p-5 flex flex-col justify-center transition-transform"
                >
                  <div className="border border-dashed border-slate-300 rounded px-3 py-2">
                    <p className="font-display text-base sm:text-lg font-bold text-slate-900">
                      Haga clic para agregar título
                    </p>
                  </div>
                  <div className="mt-2.5 border border-dashed border-slate-300 rounded px-3 py-1.5">
                    <p className="text-xs text-slate-500">
                      Haga clic para agregar subtítulo · Autor y fecha
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Type className="h-3 w-3" /> Texto
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ImageIcon className="h-3 w-3" /> Imagen
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Shapes className="h-3 w-3" /> Formas
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Palette className="h-3 w-3" /> 16:9
                    </span>
                  </div>
                </div>
              </button>

              {/* Zone 6: Speaker Notes */}
              <button
                type="button"
                onClick={() => selectZone('notes')}
                className={`text-left rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#162033] px-3 py-2 flex items-center gap-2.5 transition ${zoneRing(
                  'notes'
                )}`}
              >
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C43E1C] text-white font-bold text-[11px] tabular-nums">
                  6
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  Notas del orador: &ldquo;Saludar a la audiencia y presentar el objetivo central en 30 segundos...&rdquo;
                </span>
              </button>
            </div>
          </div>

          {/* Zone 7: Status bar & Zoom */}
          <div
            onClick={() => selectZone('status-zoom')}
            className={`rounded-b-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#162033] px-3 py-2 flex flex-wrap items-center justify-between gap-2 cursor-pointer transition ${zoneRing(
              'status-zoom'
            )}`}
          >
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#C43E1C] text-white font-bold text-[11px] tabular-nums">
                7
              </span>
              <span className="tabular-nums">Diapositiva 1 de 3</span>
              <span aria-hidden="true">·</span>
              <span>Español (Latinoamérica)</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <span>Zoom</span>
              <input
                type="range"
                min={65}
                max={105}
                value={zoom}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => {
                  setZoom(Number(e.target.value));
                  selectZone('status-zoom');
                }}
                aria-label="Zoom de diapositiva simulada"
                className="w-20 accent-[#C43E1C]"
              />
              <span className="font-mono tabular-nums w-9 text-right">{zoom}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Control & Concept Deck */}
      <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Parte {activeZone.code} de 7</span>
            <span>{activeZone.category}</span>
          </div>

          <h4 className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100">
            {activeZone.name}
          </h4>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {activeZone.description}
          </p>

          <div className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#C43E1C] dark:text-[#E85D38]">
              <Sparkles className="h-4 w-4" />
              <span>Consejo profesional</span>
            </div>
            <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">
              {activeZone.proTip}
            </p>
          </div>

          {activeZone.shortcut && (
            <div className="mt-4 flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <Keyboard className="h-3.5 w-3.5" />
                Atajo relacionado
              </span>
              <kbd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                {activeZone.shortcut}
              </kbd>
            </div>
          )}
        </div>

        {/* Quick Index Selector */}
        <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2.5">
            Selecciona una parte para inspeccionar:
          </p>
          <div className="grid grid-cols-1 gap-1.5">
            {POWERPOINT_ZONES.map((z) => {
              const isSelected = z.id === activeZoneId;
              const isDone = visitedZones.includes(z.id);
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => selectZone(z.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-[#C43E1C] text-white'
                      : 'bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono mr-2 tabular-nums">0{z.code}.</span>
                    {z.name}
                  </span>
                  {isDone && (
                    <CheckCircle2
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
          {visitedZones.length === POWERPOINT_ZONES.length && (
            <p className="mt-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              ¡Excelente! Exploraste las 7 partes clave de PowerPoint.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
