import { useMutation, useQueryClient } from '@tanstack/react-query';
import { payInvoice } from '../../api/pay-invoice';

interface Options {
  onSuccess?: () => void;
}

export const usePayInvoice = ({ onSuccess }: Options = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: payInvoice,
    onSuccess: (payment) => {
      queryClient.setQueryData(['payment'], payment);
      onSuccess?.();
    },
  });
};
