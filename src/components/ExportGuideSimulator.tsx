import React, { useState } from 'react';
import { FileDown, CheckCircle2, AlertTriangle, Download } from 'lucide-react';
import { EXPORT_FORMATS } from '../data/courseData';

export const ExportGuideSimulator: React.FC = () => {
  const [selectedId, setSelectedId] = useState(EXPORT_FORMATS[0].id);
  const [fileName, setFileName] = useState('Mi_Presentacion_Profesional');
  const [embedFonts, setEmbedFonts] = useState(true);
  const [exportedNote, setExportedNote] = useState<string | null>(null);

  const selected = EXPORT_FORMATS.find((f) => f.id === selectedId) || EXPORT_FORMATS[0];

  const handleSimulatedExport = () => {
    const cleanName = (fileName.trim() || 'Presentacion').replace(/[^a-zA-Z0-9_\- ]/g, '');
    const summaryText = [
      `AULA POWER POINT — RESUMEN DE EXPORTACIÓN PRACTICADA`,
      `====================================================`,
      `Archivo configurado: ${cleanName}${selected.extension}`,
      `Formato seleccionado: ${selected.name}`,
      `Ideal para: ${selected.bestFor}`,
      `Conserva animaciones: ${selected.keepsAnimations ? 'Sí' : 'No (estático)'}`,
      `Editable posteriormente: ${selected.editable ? 'Sí' : 'No'}`,
      `Incrustar fuentes: ${embedFonts ? 'Activado (recomendado)' : 'Desactivado'}`,
      ``,
      `Pasos exactos en Microsoft PowerPoint:`,
      ...selected.steps.map((s, i) => `${i + 1}. ${s}`),
      ``,
      `Recomendación clave: ${selected.warning}`,
    ].join('\n');

    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Guia-Exportacion-${cleanName}-${selected.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setExportedNote(
      `¡Práctica completada! Descargaste tu ficha paso a paso para guardar "${cleanName}${selected.extension}".`
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Format Selector */}
        <div className="lg:col-span-5 space-y-2.5">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Cómo guardar y exportar en diferentes formatos
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            Selecciona cada formato para conocer cuándo conviene usarlo y los pasos exactos en PowerPoint
          </p>
          {EXPORT_FORMATS.map((fmt) => {
            const active = fmt.id === selectedId;
            return (
              <button
                key={fmt.id}
                type="button"
                onClick={() => {
                  setSelectedId(fmt.id);
                  setExportedNote(null);
                }}
                className={`w-full rounded-xl border p-4 text-left transition-colors ${
                  active
                    ? 'border-[#C43E1C] bg-[#FEF2EE] dark:border-[#E85D38] dark:bg-[#2A1612]'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {fmt.name}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#C43E1C] dark:text-[#E85D38]">
                    {fmt.extension}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                  {fmt.bestFor}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive Export Inspector & Simulator */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-[#C43E1C] dark:text-[#E85D38]">
                <FileDown className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {selected.name} ({selected.extension})
                </h4>
                <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <span>Animaciones: {selected.keepsAnimations ? 'Sí conserva' : 'Estático'}</span>
                  <span aria-hidden="true">·</span>
                  <span>Editable: {selected.editable ? 'Sí' : 'Bloqueado'}</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h5 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
              ¿Cuándo debes elegir este formato?
            </h5>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {selected.bestFor}
            </p>
          </div>

          <div>
            <h5 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2.5">
              Pasos exactos dentro de Microsoft PowerPoint
            </h5>
            <ol className="space-y-2">
              {selected.steps.map((st, idx) => (
                <li
                  key={st}
                  className="flex items-start gap-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 px-3.5 py-2.5 text-sm text-slate-700 dark:text-slate-200"
                >
                  <span className="font-mono text-xs font-bold text-[#C43E1C] dark:text-[#E85D38] tabular-nums mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{st}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 p-4 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            <p>{selected.warning}</p>
          </div>

          {/* Interactive Practice Box */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4 space-y-3">
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
              Simulador de diálogo &ldquo;Guardar / Exportar&rdquo;
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-8">
                <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1">
                  Nombre de tu archivo
                </label>
                <div className="flex items-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131C2E] overflow-hidden">
                  <input
                    type="text"
                    maxLength={60}
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 bg-transparent focus:outline-none"
                  />
                  <span className="px-2.5 py-2 bg-slate-100 dark:bg-slate-800 font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {selected.extension}
                  </span>
                </div>
              </div>
              <div className="sm:col-span-4">
                <button
                  type="button"
                  onClick={handleSimulatedExport}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] px-4 py-2 text-xs font-semibold text-white transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  Practicar y bajar guía
                </button>
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={embedFonts}
                onChange={(e) => setEmbedFonts(e.target.checked)}
                className="accent-[#C43E1C]"
              />
              Incrustar fuentes en el archivo para evitar cambios de letra en otra computadora
            </label>

            {exportedNote && (
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {exportedNote}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
