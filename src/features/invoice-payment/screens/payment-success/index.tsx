import { EmptyState } from '@/shared/components/empty-state';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { View } from 'react-native';
import { PaymentSuccessCard } from '../../components/payment-success-card';
import { PayInvoiceResponse } from '../../types/pay-invoice-response';

export const PaymentSuccessScreen = () => {
  const queryClient = useQueryClient();
  const data = queryClient.getQueryData<PayInvoiceResponse>(['payment']);

  useEffect(() => {
    console.log(data);
  }, [data]);

  if (!data) return <EmptyState title={'No Data'} />;

  return (
    <View>
      <PaymentSuccessCard
        paymentId={data.paymentId}
        success={data.success}
        paymentOption={data.paymentOption}
        receiverName={data.receiverName}
        amount={data.amount}
        dueDate={data.dueDate}
      />
    </View>
  );
};
