import { Gem, Sparkles } from 'lucide-react';

interface WishPoolProps {
  stoneAmount: number;
  openTime: string;
  tossing: boolean;
  onToss: () => void;
}

export default function WishPool({ stoneAmount, openTime, tossing, onToss }: WishPoolProps) {
  return (
    <section className="gold-panel rounded-lg p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-xl font-bold text-amber-100">许愿奖池</h3>
          <p className="mt-1 text-sm text-amber-100/70">当前灵石：{stoneAmount}</p>
          <p className="mt-1 text-sm text-amber-100/58">每次投掷消耗灵石 x1</p>
        </div>
        <button type="button" onClick={onToss} className="gold-button h-11 rounded-md px-6 font-bold">
          一键投掷
        </button>
      </div>
      <div className={`wish-pool ${tossing ? 'wish-tossing' : ''} relative mt-5 h-56 overflow-hidden rounded-lg border border-amber-200/25 bg-gradient-to-b from-stone-950 to-red-950/70`}>
        <div className="absolute inset-x-8 bottom-6 h-20 rounded-[50%] border border-amber-200/40 bg-amber-300/10 shadow-[0_0_44px_rgba(255,194,70,.25)]" />
        <div className="absolute left-1/2 top-12 -translate-x-1/2 rounded-full border border-amber-100/40 bg-stone-950/80 p-5 text-amber-200 shadow-[0_0_30px_rgba(255,199,87,.24)]">
          <Gem size={44} />
        </div>
        {['元宝', '宝剑', '足球', '灵石', '金币'].map((item, index) => (
          <span
            key={item}
            className="wish-item absolute bottom-14 left-1/2 rounded-full border border-amber-100/35 bg-amber-200/15 px-3 py-1 text-xs text-amber-50"
            style={{ marginLeft: `${(index - 2) * 42}px`, animationDelay: `${index * 80}ms` }}
          >
            {item}
          </span>
        ))}
        <Sparkles className="absolute right-8 top-8 text-amber-200/70" size={30} />
        <p className="absolute bottom-4 left-0 right-0 text-center text-xs text-amber-100/54">
          虚天鼎将于{openTime}自动开启
        </p>
      </div>
    </section>
  );
}
