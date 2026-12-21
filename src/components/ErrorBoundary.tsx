import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message || 'Unexpected error' };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#EFE6FA] text-[#472B66] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-[2rem] bg-[#F9F5FE] border border-[#DECFF2] p-8 text-center shadow-[0_18px_48px_rgba(104,70,148,0.12)]">
            <p className="text-xs tracking-[0.18em] uppercase text-[#7C52B0] font-bold mb-2">
              СЯЙВО ДОГЛЯДУ
            </p>
            <h1 className="font-serif italic text-3xl font-medium text-[#472B66] mb-3">
              Щось пішло не так
            </h1>
            <p className="text-sm text-[#5C437A] mb-6 leading-relaxed">
              Виникла тимчасова помилка під час завантаження даних. Спробуйте оновити сторінку.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-shimmer px-7 py-3 rounded-full bg-[#7C52B0] text-[#FBF9FE] text-sm font-semibold hover:bg-[#633D94] transition-colors cursor-pointer"
            >
              Оновити сторінку
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
