import { X } from 'lucide-react';
import type { ReactNode } from 'react';

interface BaseModalProps {
  title: string;
  children: ReactNode;
  onClose: () => void;
}

export default function BaseModal({ title, children, onClose }: BaseModalProps) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/72 p-4 backdrop-blur-sm">
      <section className="modal-card gold-panel relative w-full max-w-lg rounded-lg p-5 text-amber-50">
        <button
          type="button"
          aria-label="关闭"
          onClick={onClose}
          className="absolute right-3 top-3 rounded-full border border-amber-200/30 p-1.5 text-amber-100 transition hover:border-amber-200 hover:bg-amber-100/10"
        >
          <X size={18} />
        </button>
        <h2 className="pr-8 text-xl font-bold text-amber-200">{title}</h2>
        <div className="mt-4">{children}</div>
      </section>
    </div>
  );
}
