import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useUIState } from '@/hooks/useUIState';
import { cn } from '@/lib/utils';

export function ToastContainer() {
  const { toasts, dismissToast } = useUIState();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 left-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.variant === 'success'
            ? CheckCircle2
            : toast.variant === 'error'
              ? AlertCircle
              : Info;
        return (
          <div
            key={toast.id}
            role={toast.variant === 'error' ? 'alert' : 'status'}
            className={cn(
              'pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-[var(--shadow-elevated)] jko-glass',
              toast.variant === 'error'
                ? 'border-rose-500/35'
                : toast.variant === 'success'
                  ? 'border-[var(--accent-border)]'
                  : 'border-[var(--border-subtle)]'
            )}
          >
            <Icon
              aria-hidden="true"
              className={cn(
                'h-4 w-4 mt-0.5 shrink-0',
                toast.variant === 'error'
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-[var(--accent)]'
              )}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-[var(--text-primary)]">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
