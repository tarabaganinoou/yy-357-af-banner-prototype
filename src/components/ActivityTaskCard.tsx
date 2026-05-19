import { Sparkles } from 'lucide-react';
import { isActionableStatus, statusText, type TaskStatus } from '../mock/pearlTreasureMock';

interface ActivityTaskCardProps {
  title: string;
  description: string;
  status: TaskStatus;
  buttonText?: string;
  onAction?: () => void;
}

const statusTone: Partial<Record<TaskStatus, string>> = {
  claimable: 'border-emerald-300/40 text-emerald-100',
  drawable: 'border-amber-300/60 text-amber-100',
  almost: 'border-yellow-300/35 text-yellow-100',
  notEligible: 'border-stone-400/35 text-stone-300',
  claimed: 'border-stone-400/35 text-stone-300',
  drawn: 'border-stone-400/35 text-stone-300',
  accelerate: 'border-sky-300/45 text-sky-100',
  apply: 'border-amber-300/60 text-amber-100',
  resubmit: 'border-amber-300/60 text-amber-100',
};

export default function ActivityTaskCard({ title, description, status, buttonText, onAction }: ActivityTaskCardProps) {
  const actionable = isActionableStatus(status) && Boolean(onAction);
  const label = buttonText ?? statusText[status];

  return (
    <article className="gold-panel rounded-lg p-4 transition hover:border-amber-200/60">
      <div className="flex items-start gap-3">
        <span className="mt-1 rounded-md border border-amber-200/30 bg-amber-300/10 p-2 text-amber-200">
          <Sparkles size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-amber-100">{title}</h3>
            <span className={`rounded-full border px-2.5 py-1 text-xs ${statusTone[status] ?? 'border-amber-300/40 text-amber-100'}`}>
              {statusText[status]}
            </span>
          </div>
          <p className="mt-2 text-sm leading-6 text-amber-100/72">{description}</p>
        </div>
      </div>
      <button
        type="button"
        disabled={!actionable}
        onClick={onAction}
        className="gold-button mt-4 h-11 w-full rounded-md text-sm font-bold transition enabled:hover:brightness-110"
      >
        {label}
      </button>
    </article>
  );
}
