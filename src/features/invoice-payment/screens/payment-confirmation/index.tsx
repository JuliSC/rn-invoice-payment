import { payInvoiceRequest } from '@/mocks/data/pay-invoice-request';
import { NumberField } from '@/shared/components/number-field';
import { PrimaryButton } from '@/shared/components/primary-button';
import { RadioGroup } from '@/shared/components/radio-group';
import { TextField } from '@/shared/components/text-field';
import { useCallback, useState } from 'react';
import { Text, View } from 'react-native';
import { usePayInvoice } from '../../hooks/mutations/use-pay-invoice';

type PaymentOption = 'pay-now' | 'pay-in-30-days' | 'split-12-months';

const paymentOptions: { label: string; value: PaymentOption }[] = [
  { label: 'Pay Now', value: 'pay-now' },
  { label: 'Pay In 30 Days', value: 'pay-in-30-days' },
  { label: 'Split In 12 Months', value: 'split-12-months' },
] as const;

export const PaymentConfirmationScreen = () => {
  const [receiverName, setReceiverName] = useState('');
  const [amount, setAmount] = useState<number | undefined>(undefined);
  const [selectedPaymentOption, setSelectedPaymentOption] =
    useState<PaymentOption>('pay-now');
  const { mutate, data } = usePayInvoice();

  const handlePayInvoice = useCallback(() => {
    mutate({
      ...payInvoiceRequest,
      amount: amount ?? 0,
      receiverName,
      paymentOption: selectedPaymentOption,
    });
  }, [amount, mutate, receiverName, selectedPaymentOption]);

  const handleValueChange = useCallback((value: PaymentOption) => {
    setSelectedPaymentOption(value);
  }, []);

  return (
    <View>
      <TextField
        value={receiverName}
        placeholder="Receiver..."
        onChangeText={(value: string) => {
          console.log(value);
          setReceiverName(value);
        }}
      />
      <NumberField
        value={amount}
        placeholder="Amount..."
        onChangeValue={setAmount}
      />
      <RadioGroup
        value={selectedPaymentOption}
        onValueChange={handleValueChange}
        options={paymentOptions}
      />
      <PrimaryButton title={'Pay Invoice'} onPress={handlePayInvoice} />
      <Text>{data?.paymentId}</Text>
      <Text>{data?.success ? 'Success!' : 'Failure'}</Text>
      <Text>{data?.paymentOption}</Text>
      <Text>{data?.receiverName}</Text>
      <Text>{data?.amount}</Text>
      <Text>{data?.dueDate}</Text>
    </View>
  );
};
