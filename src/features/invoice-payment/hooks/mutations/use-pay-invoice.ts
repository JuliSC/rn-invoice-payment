import { useMutation } from '@tanstack/react-query';
import { payInvoice } from '../../api/pay-invoice';

export const usePayInvoice = () =>
  useMutation({
    mutationFn: payInvoice,
  });
