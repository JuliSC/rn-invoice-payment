export interface PayInvoiceResponse {
  success: boolean;
  paymentId: string;
  receiverName: string;
  amount: number;
  dueDate: string;
  paymentOption: 'pay-now' | 'pay-in-30-days' | 'split-12-months';
}
