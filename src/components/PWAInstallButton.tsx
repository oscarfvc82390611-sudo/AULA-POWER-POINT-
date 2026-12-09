import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X, CheckCircle2, Share2 } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { ASSETS } from '../data/courseData';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showModal, setShowModal] = useState(false);
  const [installedJustNow, setInstalledJustNow] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok) {
        setInstalledJustNow(true);
        return;
      }
    }
    setShowModal(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131C2E] text-slate-800 dark:text-slate-100 hover:border-[#C43E1C] dark:hover:border-[#E85D38] transition-colors whitespace-nowrap shrink-0 ${
          compact ? 'px-3 py-2 text-xs font-semibold' : 'px-4 py-2 text-sm font-semibold'
        }`}
      >
        <Smartphone className="h-4 w-4 text-[#C43E1C] dark:text-[#E85D38]" />
        <span>{installedJustNow ? 'App instalada' : 'Instalar en celular'}</span>
      </button>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={ASSETS.appIcon}
                  alt="Icono oficial de AULA POWER POINT"
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 rounded-2xl object-cover shadow-sm"
                />
                <div>
                  <h3
                    id="pwa-modal-title"
                    className="text-lg font-bold text-slate-900 dark:text-slate-100"
                  >
                    Instalar AULA POWER POINT
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Acceso directo con icono oficial de PowerPoint
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Cerrar ventana"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              {isInstallable ? (
                <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 p-4">
                  <p className="font-medium text-slate-900 dark:text-slate-100">
                    Tu dispositivo soporta instalación directa en un toque.
                  </p>
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await install();
                      if (ok) {
                        setInstalledJustNow(true);
                        setShowModal(false);
                      }
                    }}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] px-4 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    Instalar ahora
                  </button>
                </div>
              ) : isIOS ? (
                <ol className="space-y-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 p-4">
                  <li className="flex items-start gap-2.5">
                    <Share2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C43E1C] dark:text-[#E85D38]" />
                    <span>
                      1. Toca el botón <strong>Compartir</strong> en la barra inferior de Safari.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C43E1C] dark:text-[#E85D38]" />
                    <span>
                      2. Desliza y elige <strong>Agregar a inicio</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C43E1C] dark:text-[#E85D38]" />
                    <span>
                      3. Confirma en <strong>Agregar</strong> y aparecerá el icono de <strong>Aula PPT</strong> en tu pantalla.
                    </span>
                  </li>
                </ol>
              ) : (
                <div className="space-y-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 p-4">
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    Cómo instalar en Android (Chrome) o Computadora:
                  </p>
                  <ol className="list-decimal pl-5 space-y-1.5 text-sm">
                    <li>
                      Abre el menú del navegador (icono <strong>⋮</strong> en Android o icono de instalación en la barra de dirección).
                    </li>
                    <li>
                      Selecciona <strong>Instalar aplicación</strong> o <strong>Añadir a pantalla de inicio</strong>.
                    </li>
                    <li>
                      ¡Listo! Se instalará con el icono rojo-naranja oficial de <strong>Aula PPT</strong> y funcionará a pantalla completa.
                    </li>
                  </ol>
                </div>
              )}
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg bg-slate-100 dark:bg-slate-800 px-4 py-2 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/90 px-3.5 py-2 text-xs font-semibold text-amber-900 dark:text-amber-100 shadow-lg"
    >
      <WifiOff className="h-4 w-4 shrink-0" />
      <span>Modo sin conexión — Usando contenido guardado en tu dispositivo</span>
    </div>
  );
};
