import { useMemo, useState } from 'react';
import ActivityTaskCard from './ActivityTaskCard';
import SportsOrderModal from './SportsOrderModal';
import TreasurePlanCard from './TreasurePlanCard';
import WishPool from './WishPool';
import { treasureMock, treasureTasks as initialTreasureTasks, type PlanId, type TreasureTask } from '../mock/pearlTreasureMock';

interface TreasurePassTabProps {
  onToast: (type: 'success' | 'error' | 'info', message: string) => void;
}

export default function TreasurePassTab({ onToast }: TreasurePassTabProps) {
  const [openedPlanId, setOpenedPlanId] = useState<PlanId | null>(treasureMock.openedPlanId);
  const [stoneAmount, setStoneAmount] = useState(treasureMock.stoneAmount);
  const [tasks, setTasks] = useState(initialTreasureTasks);
  const [tossing, setTossing] = useState(false);
  const [sportsModalOpen, setSportsModalOpen] = useState(false);

  const activePlan = treasureMock.plans.find((plan) => plan.id === openedPlanId) ?? null;
  const reward = treasureMock.rewardByPlan[openedPlanId ?? 'gold'];

  const descriptions = useMemo<Record<string, string>>(
    () => ({
      'daily-login': openedPlanId ? `每日登录专属福利${reward.dailyLoginAmount}元` : '开通藏宝阁通行证后查看专属福利',
      'rebate-bonus': openedPlanId ? `昨日返水加成${reward.rebatePercent}%（金额：${reward.rebateAmount}元）` : '开通藏宝阁通行证后查看专属福利',
      'official-bonus': openedPlanId
        ? `昨日官网福利加赠${reward.officialBonusPercent}%（金额：${reward.officialBonusAmount}元）`
        : '开通藏宝阁通行证后查看专属福利',
      'vip-speedup': openedPlanId ? `VIP升级加速豁免${reward.vipTurnoverAmount}投注额` : '开通藏宝阁通行证后查看专属福利',
      'sports-first-order': '提交体育首单注单号申请包赔',
      'vpn-reimburse': openedPlanId ? `VPN加速报销${reward.vpnAmount}元/月` : '开通藏宝阁通行证后查看专属福利',
    }),
    [openedPlanId, reward],
  );

  const updateTask = (id: string, patch: Partial<TreasureTask>) => {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, ...patch } : task)));
  };

  const openPlan = (planId: PlanId) => {
    setOpenedPlanId(planId);
    onToast('success', '开通成功，本活动周期内不可更换其他通行证');
  };

  const tossStone = () => {
    if (stoneAmount < 1) {
      onToast('error', '灵石不足，无法投掷');
      return;
    }
    setTossing(true);
    window.setTimeout(() => {
      setStoneAmount((amount) => amount - 1);
      setTossing(false);
      onToast('success', `成功投掷，虚天鼎将于${treasureMock.openTime}自动开启`);
    }, 900);
  };

  const handleTaskAction = (task: TreasureTask) => {
    if (task.type === 'claim') {
      updateTask(task.id, { status: 'claimed' });
      onToast('success', '领取成功，奖励已发放至您的账户');
    }
    if (task.type === 'accelerate') {
      updateTask(task.id, { status: 'accelerated' });
      onToast('success', '加速成功');
    }
    if (task.type === 'apply') setSportsModalOpen(true);
  };

  return (
    <>
      <section className="gold-panel rounded-lg p-5">
        <p className="text-sm text-amber-100/70">
          {activePlan ? `当前已开通：${activePlan.name}` : '请选择一种藏宝阁通行证'}
        </p>
        <p className="mt-1 text-sm text-amber-100/58">
          {activePlan ? '本活动周期内不可更换其他通行证' : '同一活动周期内仅可选择一种，开通后不可更换'}
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {treasureMock.plans.map((plan) => (
            <TreasurePlanCard
              key={plan.id}
              id={plan.id}
              name={plan.name}
              price={plan.price}
              description={plan.description}
              isOpened={openedPlanId === plan.id}
              disabled={Boolean(openedPlanId && openedPlanId !== plan.id)}
              onOpen={() => openPlan(plan.id)}
            />
          ))}
        </div>
      </section>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.15fr]">
        <WishPool stoneAmount={stoneAmount} openTime={treasureMock.openTime} tossing={tossing} onToss={tossStone} />
        <section className="grid gap-4 md:grid-cols-2">
          {tasks.map((task) => (
            <ActivityTaskCard
              key={task.id}
              title={task.title}
              description={descriptions[task.id] ?? task.description ?? ''}
              status={task.status}
              onAction={
                ['claimable', 'accelerate', 'apply', 'resubmit'].includes(task.status)
                  ? () => handleTaskAction(task)
                  : undefined
              }
            />
          ))}
        </section>
      </div>
      {sportsModalOpen && (
        <SportsOrderModal
          onError={(message) => onToast('error', message)}
          onClose={() => setSportsModalOpen(false)}
          onSubmit={() => {
            updateTask('sports-first-order', { status: 'applied' });
            setSportsModalOpen(false);
            onToast('success', '提交成功，请等待审核');
          }}
        />
      )}
    </>
  );
}
