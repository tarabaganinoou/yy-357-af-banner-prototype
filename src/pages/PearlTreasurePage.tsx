import { useEffect, useState } from 'react';
import GoldTouchTab from '../components/GoldTouchTab';
import OpenSesameTab from '../components/OpenSesameTab';
import Toast, { type ToastState } from '../components/Toast';
import TreasureLayout from '../components/TreasureLayout';
import TreasurePassTab from '../components/TreasurePassTab';
import type { ActivityTabKey } from '../mock/pearlTreasureMock';

export default function PearlTreasurePage() {
  const [activeTab, setActiveTab] = useState<ActivityTabKey>('open-sesame');
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (type: ToastState['type'], message: string) => {
    setToast({ id: Date.now(), type, message });
  };

  return (
    <>
      <TreasureLayout activeTab={activeTab} onTabChange={setActiveTab}>
        {activeTab === 'open-sesame' && <OpenSesameTab onToast={showToast} />}
        {activeTab === 'treasure-pass' && <TreasurePassTab onToast={showToast} />}
        {activeTab === 'gold-touch' && <GoldTouchTab onToast={showToast} />}
      </TreasureLayout>
      <Toast toast={toast} />
    </>
  );
}
