import { PaymentOption } from './payment-option';

export interface PayInvoiceRequest {
  receiverName: string;
  amount: number;
  dueDate: string;
  paymentOption: PaymentOption;
}
