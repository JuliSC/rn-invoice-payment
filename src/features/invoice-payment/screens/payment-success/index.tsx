import { EmptyState } from '@/shared/components/empty-state';
import { Screen } from '@/shared/components/screen';
import { useQueryClient } from '@tanstack/react-query';
import { PaymentSuccessCard } from '../../components/payment-success-card';
import { PayInvoiceResponse } from '../../types/pay-invoice-response';

export const PaymentSuccessScreen = () => {
  const queryClient = useQueryClient();
  const data = queryClient.getQueryData<PayInvoiceResponse>(['payment']);

  if (!data) return <EmptyState title={'No Data'} />;

  return (
    <Screen>
      <PaymentSuccessCard
        paymentId={data.paymentId}
        success={data.success}
        paymentOption={data.paymentOption}
        receiverName={data.receiverName}
        amount={data.amount}
        dueDate={data.dueDate}
      />
    </Screen>
  );
};
