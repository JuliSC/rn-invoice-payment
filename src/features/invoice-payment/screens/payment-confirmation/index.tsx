import { NumberField } from '@/shared/components/number-field';
import { PrimaryButton } from '@/shared/components/primary-button';
import { RadioGroup } from '@/shared/components/radio-group';
import { TextField } from '@/shared/components/text-field';
import { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';
import { PaymentSuccessCard } from '../../components/payment-success-card';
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

  const dueDate = useMemo(() => {
    switch (selectedPaymentOption) {
      case 'pay-in-30-days':
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 30);
        return dueDate.toISOString();
      case 'pay-now':
      case 'split-12-months':
        return new Date().toISOString();
    }
  }, [selectedPaymentOption]);

  const handlePayInvoice = useCallback(() => {
    mutate({
      dueDate,
      amount: amount ?? 0,
      receiverName,
      paymentOption: selectedPaymentOption,
    });
  }, [amount, dueDate, mutate, receiverName, selectedPaymentOption]);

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
      {data && (
        <PaymentSuccessCard
          paymentId={data.paymentId}
          success={data.success}
          paymentOption={data.paymentOption}
          receiverName={data.receiverName}
          amount={data.amount}
          dueDate={data.dueDate}
        />
      )}
    </View>
  );
};
