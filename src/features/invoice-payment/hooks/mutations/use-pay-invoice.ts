import { ApiError } from '@/api/types/api-error';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { payInvoice } from '../../api/pay-invoice';
import { PayInvoiceRequest } from '../../types/pay-invoice-request';
import { PayInvoiceResponse } from '../../types/pay-invoice-response';

interface Options {
  onSuccess?: () => void;
}

export const usePayInvoice = ({ onSuccess }: Options = {}) => {
  const queryClient = useQueryClient();

  return useMutation<PayInvoiceResponse, ApiError, PayInvoiceRequest>({
    mutationFn: payInvoice,
    onSuccess: (payment) => {
      queryClient.setQueryData(['payment'], payment);
      onSuccess?.();
    },
  });
};
