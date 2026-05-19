export interface ToastState {
  id: number;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface ToastProps {
  toast: ToastState | null;
}

const tone = {
  success: 'border-emerald-300/60 bg-emerald-950/90 text-emerald-100',
  error: 'border-red-300/60 bg-red-950/90 text-red-100',
  info: 'border-amber-300/60 bg-stone-950/90 text-amber-100',
};

export default function Toast({ toast }: ToastProps) {
  if (!toast) return null;

  return (
    <div
      key={toast.id}
      className={`toast-card fixed left-1/2 top-5 z-50 max-w-[90vw] -translate-x-1/2 rounded-md border px-5 py-3 text-sm shadow-2xl ${tone[toast.type]}`}
    >
      {toast.message}
    </div>
  );
}
