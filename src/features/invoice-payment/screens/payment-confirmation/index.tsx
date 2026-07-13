import { payInvoiceRequest } from '@/mocks/data/pay-invoice-request';
import { PrimaryButton } from '@/shared/components/primary-button';
import { useCallback } from 'react';
import { Text, View } from 'react-native';
import { usePayInvoice } from '../../hooks/mutations/use-pay-invoice';

export const PaymentConfirmationScreen = () => {
  const { mutate, data } = usePayInvoice();

  const handlePayInvoice = useCallback(() => {
    mutate(payInvoiceRequest);
  }, []);

  return (
    <View>
      <PrimaryButton title={'Pay Invoice'} onPress={handlePayInvoice} />
      <Text>{data?.paymentId}</Text>
      <Text>{data?.success ? 'Success!' : 'Failure'}</Text>
    </View>
  );
};
