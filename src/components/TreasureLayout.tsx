import { ArrowLeft, Gem, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';
import type { ActivityTabKey } from '../mock/pearlTreasureMock';
import TreasureTabs from './TreasureTabs';

interface TreasureLayoutProps {
  activeTab: ActivityTabKey;
  onTabChange: (tab: ActivityTabKey) => void;
  children: ReactNode;
}

export default function TreasureLayout({ activeTab, onTabChange, children }: TreasureLayoutProps) {
  const goBack = () => {
    if (window.history.length > 1) window.history.back();
    else console.log('返回');
  };

  return (
    <main className="treasure-bg relative min-h-screen overflow-hidden px-4 py-5 text-amber-50 md:px-8 md:py-8">
      <div className="pointer-events-none absolute left-8 top-24 h-24 w-24 rounded-full border border-amber-100/20 opacity-60" />
      <div className="pointer-events-none absolute right-10 top-32 h-28 w-28 rounded-full border border-emerald-200/20 opacity-50" />
      <button
        type="button"
        onClick={goBack}
        className="relative z-10 inline-flex h-10 items-center gap-2 rounded-md border border-amber-200/35 bg-black/24 px-4 text-sm font-bold text-amber-100 transition hover:border-amber-200 hover:bg-amber-100/10"
      >
        <ArrowLeft size={17} />
        返回
      </button>
      <header className="relative z-10 mx-auto max-w-5xl pb-8 pt-4 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-amber-200/45 bg-amber-300/10 text-amber-200 shadow-[0_0_28px_rgba(255,201,80,.25)]">
          <Gem size={34} />
        </div>
        <h1 className="text-5xl font-black tracking-normal text-amber-100 drop-shadow-[0_0_18px_rgba(255,205,99,.36)] md:text-7xl">
          珠光宝气
        </h1>
        <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-black/20 px-4 py-2 text-sm text-amber-100/74">
          <Sparkles size={15} />
          开启藏宝阁选项
        </p>
      </header>
      <div className="relative z-10 mx-auto max-w-6xl">
        <TreasureTabs activeTab={activeTab} onChange={onTabChange} />
        <section className="mt-5 md:mt-7">{children}</section>
      </div>
    </main>
  );
}
