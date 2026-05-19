import BaseModal from './BaseModal';

interface QuizConfirmModalProps {
  paymentType: 'stone' | 'balance';
  balanceCost: number;
  onConfirm: () => void;
  onClose: () => void;
}

export default function QuizConfirmModal({ paymentType, balanceCost, onConfirm, onClose }: QuizConfirmModalProps) {
  const message =
    paymentType === 'stone'
      ? '本次竞猜将消耗灵石 x1，提交后不可修改答案，确认提交吗？'
      : `本次竞猜将消耗余额 ${balanceCost} 元，提交后不可修改答案，确认提交吗？`;

  return (
    <BaseModal title="提交确认" onClose={onClose}>
      <p className="text-base leading-7 text-amber-50">{message}</p>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button type="button" onClick={onConfirm} className="gold-button h-11 rounded-md font-bold">
          确认
        </button>
        <button
          type="button"
          onClick={onClose}
          className="h-11 rounded-md border border-amber-200/35 text-amber-100 transition hover:bg-amber-100/10"
        >
          再想想
        </button>
      </div>
    </BaseModal>
  );
}
