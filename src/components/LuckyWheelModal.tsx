import { useState } from 'react';
import BaseModal from './BaseModal';
import type { Prize } from '../mock/pearlTreasureMock';

interface LuckyWheelModalProps {
  prizes: Prize[];
  onDone: (prize: Prize) => void;
  onClose: () => void;
}

export default function LuckyWheelModal({ prizes, onDone, onClose }: LuckyWheelModalProps) {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<Prize | null>(null);

  const startDraw = () => {
    if (spinning || result) return;
    setSpinning(true);
    const picked = prizes[Math.floor(Math.random() * prizes.length)];
    window.setTimeout(() => {
      setResult(picked);
      setSpinning(false);
      onDone(picked);
    }, 1850);
  };

  const resultText = result
    ? result.name === '谢谢惠顾'
      ? '很遗憾，本次未中奖'
      : result.name === '灵石'
        ? `恭喜获得灵石 x ${result.stoneAmount ?? 1}，奖励已发放至您的账户`
        : `恭喜获得天降横财 ${result.bonusAmount ?? 0} 元，奖励已发放至您的账户`
    : '点击开始抽奖，转盘停止后显示结果';

  return (
    <BaseModal title="转盘抽奖" onClose={result ? onClose : () => undefined}>
      <div className="flex flex-col items-center">
        <div className="relative h-64 w-64">
          <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 text-3xl text-red-400">▼</div>
          <div
            className={`grid h-full w-full place-items-center rounded-full border-4 border-amber-200 bg-[conic-gradient(from_0deg,#7b1d1a,#d6a23d,#214f3c,#9f2c28,#f1cf78,#7b1d1a)] p-4 shadow-[0_0_36px_rgba(255,196,73,.36)] ${spinning ? 'wheel-spinning' : ''}`}
          >
            <div className="grid h-28 w-28 place-items-center rounded-full border border-amber-100/70 bg-stone-950/88 text-center text-sm font-bold text-amber-100">
              珠光宝气
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs text-amber-100/72">
          {prizes.map((prize) => (
            <span key={prize.name} className="rounded-full border border-amber-200/25 px-3 py-1">
              {prize.name} {prize.rate}%
            </span>
          ))}
        </div>
        <p className="mt-4 min-h-7 text-center text-sm text-amber-50">{resultText}</p>
        <button
          type="button"
          disabled={spinning || Boolean(result)}
          onClick={startDraw}
          className="gold-button mt-4 h-11 w-full rounded-md font-bold"
        >
          开始抽奖
        </button>
        {result && (
          <button
            type="button"
            onClick={onClose}
            className="mt-3 h-10 w-full rounded-md border border-amber-200/35 text-amber-100 transition hover:bg-amber-100/10"
          >
            关闭
          </button>
        )}
      </div>
    </BaseModal>
  );
}
