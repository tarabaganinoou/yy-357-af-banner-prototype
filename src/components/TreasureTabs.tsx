import type { ActivityTabKey } from '../mock/pearlTreasureMock';
import { tabs } from '../mock/pearlTreasureMock';

interface TreasureTabsProps {
  activeTab: ActivityTabKey;
  onChange: (tab: ActivityTabKey) => void;
}

export default function TreasureTabs({ activeTab, onChange }: TreasureTabsProps) {
  return (
    <nav className="mx-auto grid max-w-3xl grid-cols-3 gap-2 rounded-lg border border-amber-200/25 bg-black/24 p-2">
      {tabs.map((tab) => {
        const active = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onChange(tab.key)}
            className={`h-12 rounded-md text-sm font-bold transition md:text-base ${
              active
                ? 'gold-button'
                : 'border border-amber-200/15 bg-stone-950/50 text-amber-100/66 hover:border-amber-200/55 hover:text-amber-100'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
