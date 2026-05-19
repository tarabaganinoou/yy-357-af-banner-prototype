import { Crown } from 'lucide-react';
import type { PlanId } from '../mock/pearlTreasureMock';

interface TreasurePlanCardProps {
  id: PlanId;
  name: string;
  price: number;
  description: string;
  isOpened: boolean;
  disabled: boolean;
  onOpen: () => void;
}

export default function TreasurePlanCard({ id, name, price, description, isOpened, disabled, onOpen }: TreasurePlanCardProps) {
  const buttonText = isOpened ? '已开通' : disabled ? '本周期不可开通' : '立即开通';

  return (
    <article className={`gold-panel rounded-lg p-5 ${id === 'divine' ? 'border-red-300/45' : ''}`}>
      <div className="flex items-center gap-3">
        <span className="rounded-md border border-amber-200/40 bg-amber-300/10 p-2 text-amber-200">
          <Crown size={22} />
        </span>
        <div>
          <h3 className="text-xl font-bold text-amber-100">{name}</h3>
          <p className="text-sm text-amber-100/62">开通价格：{price}元</p>
        </div>
      </div>
      <p className="mt-4 min-h-12 text-sm leading-6 text-amber-50/72">{description}</p>
      <button
        type="button"
        disabled={isOpened || disabled}
        onClick={onOpen}
        className="gold-button mt-4 h-11 w-full rounded-md text-sm font-bold transition enabled:hover:brightness-110"
      >
        {buttonText}
      </button>
    </article>
  );
}
