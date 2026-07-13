import { apiClient } from '@/api';
import { Endpoints } from '@/api/endpoints';
import { PayInvoiceRequest } from '../types/pay-invoice-request';
import { PayInvoiceResponse } from '../types/pay-invoice-response';

export const payInvoice = (request: PayInvoiceRequest) =>
  apiClient.post<PayInvoiceResponse, PayInvoiceRequest>(
    Endpoints.PAY_INVOICE,
    request,
  );
