import { useState } from 'react';
import ActivityTaskCard from './ActivityTaskCard';
import ClaimConfirmModal from './ClaimConfirmModal';
import LuckyWheelModal from './LuckyWheelModal';
import { openSesameTasks as initialTasks, type OpenSesameTask, type Prize } from '../mock/pearlTreasureMock';

interface OpenSesameTabProps {
  onToast: (type: 'success' | 'error' | 'info', message: string) => void;
}

export default function OpenSesameTab({ onToast }: OpenSesameTabProps) {
  const [tasks, setTasks] = useState(initialTasks);
  const [claimTask, setClaimTask] = useState<OpenSesameTask | null>(null);
  const [wheelTask, setWheelTask] = useState<OpenSesameTask | null>(null);

  const updateTask = (id: string, patch: Partial<OpenSesameTask>) => {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, ...patch } : task)));
  };

  const confirmClaim = () => {
    if (!claimTask) return;
    updateTask(claimTask.id, { status: 'claimed', buttonText: '已领取' });
    setClaimTask(null);
    onToast('success', '领取成功，奖励已发放至您的账户');
  };

  const completeDraw = (taskId: string, prize: Prize) => {
    updateTask(taskId, { status: 'drawn', buttonText: '已抽奖' });
    if (prize.name === '谢谢惠顾') onToast('info', '很遗憾，本次未中奖');
    if (prize.name === '灵石') onToast('success', `恭喜获得灵石 x ${prize.stoneAmount ?? 1}，奖励已发放至您的账户`);
    if (prize.name === '天降横财') onToast('success', `恭喜获得天降横财 ${prize.bonusAmount ?? 0} 元，奖励已发放至您的账户`);
  };

  return (
    <>
      <div className="grid gap-4 md:grid-cols-3">
        {tasks.map((task) => (
          <ActivityTaskCard
            key={task.id}
            title={task.title}
            description={task.description}
            status={task.status}
            buttonText={task.buttonText}
            onAction={
              task.status === 'claimable'
                ? () => setClaimTask(task)
                : task.status === 'drawable'
                  ? () => setWheelTask(task)
                  : undefined
            }
          />
        ))}
      </div>
      <div className="gold-panel mt-5 rounded-lg p-5">
        <h2 className="text-xl font-bold text-amber-100">今日活动状态</h2>
        <p className="mt-2 text-sm leading-6 text-amber-100/68">
          芝麻开门内三个活动，每位会员每日每个活动只能操作一次。已领取或已抽奖后按钮会自动锁定。
        </p>
      </div>
      {claimTask && (
        <ClaimConfirmModal
          bonusAmount={claimTask.rewardAmount ?? 0}
          turnoverAmount={claimTask.turnoverAmount ?? 0}
          onConfirm={confirmClaim}
          onClose={() => setClaimTask(null)}
        />
      )}
      {wheelTask && wheelTask.prizes && (
        <LuckyWheelModal
          prizes={wheelTask.prizes}
          onDone={(prize) => completeDraw(wheelTask.id, prize)}
          onClose={() => setWheelTask(null)}
        />
      )}
    </>
  );
}
