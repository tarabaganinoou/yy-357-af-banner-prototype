import BaseModal from './BaseModal';

interface ClaimConfirmModalProps {
  bonusAmount: number;
  turnoverAmount: number;
  onConfirm: () => void;
  onClose: () => void;
}

export default function ClaimConfirmModal({ bonusAmount, turnoverAmount, onConfirm, onClose }: ClaimConfirmModalProps) {
  return (
    <BaseModal title="领取确认" onClose={onClose}>
      <p className="text-base leading-7 text-amber-50">
        恭喜您达成{bonusAmount}元彩金成就，确认领取后仅需{turnoverAmount}流水
      </p>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button type="button" className="gold-button h-11 rounded-md font-bold" onClick={onConfirm}>
          确认
        </button>
        <button
          type="button"
          className="h-11 rounded-md border border-amber-200/35 text-amber-100 transition hover:bg-amber-100/10"
          onClick={onClose}
        >
          再想想
        </button>
      </div>
    </BaseModal>
  );
}
