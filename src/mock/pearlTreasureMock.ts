export type ActivityTabKey = 'open-sesame' | 'treasure-pass' | 'gold-touch';

export type TaskStatus =
  | 'almost'
  | 'claimable'
  | 'claimed'
  | 'drawable'
  | 'drawn'
  | 'notEligible'
  | 'apply'
  | 'applied'
  | 'resubmit'
  | 'approved'
  | 'accelerate'
  | 'accelerated';

export interface OpenSesameTask {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  buttonText: string;
  rewardAmount?: number;
  turnoverAmount?: number;
  type: 'claim' | 'wheel';
  prizes?: Prize[];
}

export interface Prize {
  name: '谢谢惠顾' | '灵石' | '天降横财';
  rate: number;
  stoneAmount?: number;
  bonusAmount?: number;
  rule?: string;
}

export type PlanId = 'gold' | 'divine';

export interface TreasureTask {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  type: 'claim' | 'accelerate' | 'apply';
}

export const tabs = [
  { key: 'open-sesame' as const, label: '芝麻开门' },
  { key: 'treasure-pass' as const, label: '藏宝阁' },
  { key: 'gold-touch' as const, label: '点石成金' },
];

export const openSesameTasks: OpenSesameTask[] = [
  {
    id: 'free-bonus',
    title: '指定会员免费礼金',
    description: '符合资格即可领取转运金',
    status: 'claimable',
    buttonText: '点击领取',
    rewardAmount: 18,
    turnoverAmount: 188,
    type: 'claim',
  },
  {
    id: 'weekly-bet-draw',
    title: '单周打码达标抽奖',
    description: '单周打码达标即可参与转盘抽奖',
    status: 'drawable',
    buttonText: '转盘抽奖',
    type: 'wheel',
    prizes: [
      { name: '谢谢惠顾', rate: 80 },
      { name: '灵石', rate: 15, stoneAmount: 1 },
      { name: '天降横财', rate: 5, bonusAmount: 18, rule: '当日存款1%，最低3元，最高18元' },
    ],
  },
  {
    id: 'usdt-wallet-draw',
    title: 'USDT钱包净存款红包抽奖',
    description: 'USDT或钱包净存款达标即可参与转盘抽奖',
    status: 'drawable',
    buttonText: '转盘抽奖',
    type: 'wheel',
    prizes: [
      { name: '谢谢惠顾', rate: 80 },
      { name: '灵石', rate: 15, stoneAmount: 1 },
      { name: '天降横财', rate: 5, bonusAmount: 28, rule: '当日U/钱包存款2%，最低5元，最高28元' },
    ],
  },
];

export const treasureMock = {
  activityCycleId: '2026-06',
  openedPlanId: null as null | PlanId,
  stoneAmount: 3,
  openTime: '2026年6月1日14:00',
  plans: [
    {
      id: 'gold' as const,
      name: '黄金宝阁',
      price: 188,
      rewardLevel: 'standard',
      description: '开通后可参与黄金宝阁专属福利',
    },
    {
      id: 'divine' as const,
      name: '神品宝阁',
      price: 388,
      rewardLevel: 'premium',
      description: '开通后可参与神品宝阁专属福利',
    },
  ],
  rewardByPlan: {
    gold: {
      dailyLoginAmount: 18,
      rebatePercent: 10,
      rebateAmount: 8,
      officialBonusPercent: 10,
      officialBonusAmount: 6,
      vipTurnoverAmount: 1888,
      vpnAmount: 30,
    },
    divine: {
      dailyLoginAmount: 38,
      rebatePercent: 20,
      rebateAmount: 18,
      officialBonusPercent: 20,
      officialBonusAmount: 16,
      vipTurnoverAmount: 3888,
      vpnAmount: 60,
    },
  },
};

export const treasureTasks: TreasureTask[] = [
  { id: 'daily-login', title: '每日登录专属福利', status: 'claimable', type: 'claim' },
  { id: 'rebate-bonus', title: '昨日返水加成', status: 'claimable', type: 'claim' },
  { id: 'official-bonus', title: '昨日官网福利加赠', status: 'notEligible', type: 'claim' },
  { id: 'vip-speedup', title: 'VIP升级加速', status: 'accelerate', type: 'accelerate' },
  {
    id: 'sports-first-order',
    title: '体育首单包赔申请',
    description: '提交体育首单注单号申请包赔',
    status: 'apply',
    type: 'apply',
  },
  { id: 'vpn-reimburse', title: 'VPN加速报销', status: 'claimable', type: 'claim' },
];

export const goldTouchQuiz = {
  question: '美伊战争会在5月31日结束前达成停战协议吗？',
  description: '开奖时间为2026年6月1日14:00，以xxxx结果为准',
  options: [
    { label: 'YES', value: 'yes' as const },
    { label: 'NO', value: 'no' as const },
  ],
  paymentMethods: [
    { type: 'stone' as const, label: '灵石 x1', cost: 1 },
    { type: 'balance' as const, label: '余额 10 元', cost: 10 },
  ],
  userStoneAmount: 5,
  userBalance: 100,
};

export const statusText: Record<TaskStatus, string> = {
  almost: '差一点',
  claimable: '领取',
  claimed: '已领取',
  drawable: '转盘抽奖',
  drawn: '已抽奖',
  notEligible: '不符合',
  apply: '申请',
  applied: '已申请',
  resubmit: '重新提交',
  approved: '已通过',
  accelerate: '加速',
  accelerated: '已加速',
};

export const isActionableStatus = (status: TaskStatus) =>
  ['claimable', 'drawable', 'apply', 'resubmit', 'accelerate'].includes(status);
