import { PrimaryButton } from '@/shared/components/primary-button';
import { RadioGroup } from '@/shared/components/radio-group';
import { Screen } from '@/shared/components/screen';
import { FontSize } from '@/shared/constants/theme';
import { router } from 'expo-router';
import { useCallback } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { usePayInvoice } from '../../hooks/mutations/use-pay-invoice';
import { usePayInvoiceStore } from '../../store';

type PaymentOption = 'pay-now' | 'pay-in-30-days' | 'split-12-months';

const paymentOptions: { label: string; value: PaymentOption }[] = [
  { label: 'Pay Now', value: 'pay-now' },
  { label: 'Pay In 30 Days', value: 'pay-in-30-days' },
  { label: 'Split In 12 Months', value: 'split-12-months' },
] as const;

export const PaymentOptionsScreen = () => {
  const {
    receiverName,
    amount,
    dueDate,
    selectedPaymentOption,
    setSelectedPaymentOption,
  } = usePayInvoiceStore();

  const { mutate } = usePayInvoice({
    onSuccess: () => router.push('/payment-success'),
  });

  const handlePayInvoice = useCallback(() => {
    mutate({
      dueDate: dueDate.toISOString(),
      amount: amount ?? 0,
      receiverName,
      paymentOption: selectedPaymentOption,
    });
  }, [amount, dueDate, mutate, receiverName, selectedPaymentOption]);

  const handleValueChange = useCallback(
    (value: PaymentOption) => {
      setSelectedPaymentOption(value);
    },
    [setSelectedPaymentOption],
  );

  return (
    <Screen>
      <ScrollView>
        <Text style={styles.title}>When would you like to pay?</Text>
        <RadioGroup
          value={selectedPaymentOption}
          onValueChange={handleValueChange}
          options={paymentOptions}
        />
      </ScrollView>
      <View>
        <PrimaryButton title={'Pay Invoice'} onPress={handlePayInvoice} />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: FontSize.xl,
  },
});
