import { PaymentOption } from './payment-option';

export interface PayInvoiceResponse {
  success: boolean;
  paymentId: string;
  receiverName: string;
  amount: number;
  dueDate: string;
  paymentOption: PaymentOption;
}
