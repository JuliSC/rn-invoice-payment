import { create } from 'zustand';
import { PaymentOption } from '../types/payment-option';

type Store = {
  receiverName: string;
  setReceiverName: (receiverName: string) => void;

  amount?: number;
  setAmount: (amount?: number) => void;

  dueDate: Date;
  setDueDate: (dueDate: Date) => void;

  selectedPaymentOption: PaymentOption;
  setSelectedPaymentOption: (paymentOption: PaymentOption) => void;
};

export const usePayInvoiceStore = create<Store>((set) => ({
  receiverName: '',
  setReceiverName: (receiverName) => set({ receiverName }),

  amount: undefined,
  setAmount: (amount) => set({ amount }),

  dueDate: new Date(),
  setDueDate: (dueDate) => set({ dueDate }),

  selectedPaymentOption: 'pay-now',
  setSelectedPaymentOption: (selectedPaymentOption) =>
    set({ selectedPaymentOption }),
}));
