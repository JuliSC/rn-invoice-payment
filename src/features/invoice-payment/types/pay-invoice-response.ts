export interface PayInvoiceResponse {
  success: boolean;
  paymentId: string;
  paymentOption: 'pay-now' | 'pay-in-30-days' | 'split-12-months';
}
