import { useState } from 'react';
import QuizConfirmModal from './QuizConfirmModal';
import { goldTouchQuiz } from '../mock/pearlTreasureMock';

interface GoldTouchTabProps {
  onToast: (type: 'success' | 'error' | 'info', message: string) => void;
}

type GuessOption = 'yes' | 'no';
type PaymentType = 'stone' | 'balance';

export default function GoldTouchTab({ onToast }: GoldTouchTabProps) {
  const [selectedOption, setSelectedOption] = useState<GuessOption | null>(null);
  const [paymentType, setPaymentType] = useState<PaymentType>('stone');
  const [stoneAmount, setStoneAmount] = useState(goldTouchQuiz.userStoneAmount);
  const [balance, setBalance] = useState(goldTouchQuiz.userBalance);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const balanceCost = goldTouchQuiz.paymentMethods.find((method) => method.type === 'balance')?.cost ?? 10;

  const submit = () => {
    if (!selectedOption) {
      onToast('error', '请选择竞猜选项');
      return;
    }
    if (paymentType === 'stone' && stoneAmount < 1) {
      onToast('error', '灵石不足，无法参与竞猜');
      return;
    }
    if (paymentType === 'balance' && balance < balanceCost) {
      onToast('error', '余额不足，无法参与竞猜');
      return;
    }
    setConfirmOpen(true);
  };

  const confirmSubmit = () => {
    if (paymentType === 'stone') setStoneAmount((amount) => amount - 1);
    if (paymentType === 'balance') setBalance((amount) => amount - balanceCost);
    setSelectedOption(null);
    setConfirmOpen(false);
    onToast('success', '竞猜提交成功，答案提交后不可修改');
  };

  return (
    <>
      <section className="gold-panel rounded-lg p-5">
        <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <h2 className="text-2xl font-bold text-amber-100">{goldTouchQuiz.question}</h2>
            <p className="mt-3 text-sm text-amber-100/66">{goldTouchQuiz.description}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {goldTouchQuiz.options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSelectedOption(option.value)}
                  className={`h-20 rounded-lg border text-2xl font-black transition ${
                    selectedOption === option.value
                      ? 'border-amber-200 bg-amber-300/18 text-amber-100 shadow-[0_0_22px_rgba(255,198,75,.18)]'
                      : 'border-amber-200/20 bg-black/24 text-amber-100/62 hover:border-amber-200/55'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          <aside className="rounded-lg border border-amber-200/24 bg-black/22 p-4">
            <h3 className="text-lg font-bold text-amber-100">消耗方式</h3>
            <div className="mt-4 grid gap-3">
              {goldTouchQuiz.paymentMethods.map((method) => (
                <button
                  key={method.type}
                  type="button"
                  onClick={() => setPaymentType(method.type)}
                  className={`h-12 rounded-md border text-sm font-bold transition ${
                    paymentType === method.type
                      ? 'border-amber-200 bg-amber-300/16 text-amber-100'
                      : 'border-amber-200/20 text-amber-100/64 hover:border-amber-200/50'
                  }`}
                >
                  {method.label}
                </button>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-center text-xs text-amber-100/65">
              <span className="rounded-md border border-amber-200/16 py-2">灵石：{stoneAmount}</span>
              <span className="rounded-md border border-amber-200/16 py-2">余额：{balance}元</span>
            </div>
            <button type="button" onClick={submit} className="gold-button mt-5 h-12 w-full rounded-md font-bold">
              提交
            </button>
            <p className="mt-3 text-xs leading-5 text-amber-100/55">您可继续参与竞猜，每次竞猜将消耗灵石或余额</p>
          </aside>
        </div>
      </section>
      {confirmOpen && (
        <QuizConfirmModal
          paymentType={paymentType}
          balanceCost={balanceCost}
          onConfirm={confirmSubmit}
          onClose={() => setConfirmOpen(false)}
        />
      )}
    </>
  );
}
