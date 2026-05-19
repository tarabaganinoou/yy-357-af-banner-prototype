import { useState } from 'react';
import BaseModal from './BaseModal';

interface SportsOrderModalProps {
  onSubmit: (orderNo: string) => void;
  onClose: () => void;
  onError: (message: string) => void;
}

export default function SportsOrderModal({ onSubmit, onClose, onError }: SportsOrderModalProps) {
  const [orderNo, setOrderNo] = useState('');

  const submit = () => {
    if (!orderNo.trim()) {
      onError('请输入注单号');
      return;
    }
    onSubmit(orderNo.trim());
  };

  return (
    <BaseModal title="体育首单包赔申请" onClose={onClose}>
      <label className="block text-sm text-amber-100/78" htmlFor="sports-order">
        请输入体育首单注单号
      </label>
      <input
        id="sports-order"
        value={orderNo}
        onChange={(event) => setOrderNo(event.target.value)}
        placeholder="请输入注单号"
        className="mt-3 h-12 w-full rounded-md border border-amber-200/35 bg-black/32 px-4 text-amber-50 outline-none transition placeholder:text-amber-100/35 focus:border-amber-200"
      />
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button type="button" onClick={submit} className="gold-button h-11 rounded-md font-bold">
          提交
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
