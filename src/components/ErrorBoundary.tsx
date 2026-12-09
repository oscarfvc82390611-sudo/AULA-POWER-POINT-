import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'Ocurrió un error inesperado.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0B1120] p-6">
          <div className="max-w-md w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2E] p-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 dark:bg-red-950/40 text-[#C43E1C] dark:text-[#E85D38]">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Algo no salió como esperábamos
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Detectamos un inconveniente al sincronizar tus datos. Puedes recargar la vista para continuar aprendiendo.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#C43E1C] hover:bg-[#A93215] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              Recargar AULA POWER POINT
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
