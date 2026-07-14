import { useDocumentScanner } from '@/features/document-scanning/hooks/use-scan-document';
import { DateField } from '@/shared/components/date-field';
import { NumberField } from '@/shared/components/number-field';
import { PrimaryButton } from '@/shared/components/primary-button';
import { RadioGroup } from '@/shared/components/radio-group';
import { Screen } from '@/shared/components/screen';
import { TextField } from '@/shared/components/text-field';
import { Spacing } from '@/shared/constants/theme';
import { usePickImage } from '@/shared/hooks/use-pick-image';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { usePayInvoice } from '../../hooks/mutations/use-pay-invoice';
import { parseInvoice } from '../../services/parse-invoice';

type PaymentOption = 'pay-now' | 'pay-in-30-days' | 'split-12-months';

const paymentOptions: { label: string; value: PaymentOption }[] = [
  { label: 'Pay Now', value: 'pay-now' },
  { label: 'Pay In 30 Days', value: 'pay-in-30-days' },
  { label: 'Split In 12 Months', value: 'split-12-months' },
] as const;

export const PaymentConfirmationScreen = () => {
  const [receiverName, setReceiverName] = useState('');
  const [amount, setAmount] = useState<number | undefined>(undefined);
  const [dueDate, setDueDate] = useState(new Date());
  const [selectedPaymentOption, setSelectedPaymentOption] =
    useState<PaymentOption>('pay-now');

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

  const handleValueChange = useCallback((value: PaymentOption) => {
    setSelectedPaymentOption(value);
  }, []);

  const processPickedImage = useCallback(async (uri: string) => {
    try {
      const result = await parseInvoice(uri);
      if (result.amount) setAmount(result.amount);
      if (result.receiverName) setReceiverName(result.receiverName);
      if (result.dueDate) setDueDate(result.dueDate);
    } catch (error) {
      console.error('Error recognizing text:', error);
    }
  }, []);

  const { openScanner } = useDocumentScanner({
    onDocumentScanned: processPickedImage,
  });

  const { pickImage } = usePickImage({ onImagePicked: processPickedImage });

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container}>
        <TextField
          value={receiverName}
          placeholder="Receiver..."
          onChangeText={setReceiverName}
        />
        <NumberField
          value={amount}
          placeholder="Amount..."
          onChangeValue={setAmount}
        />
        <DateField
          title="Select date"
          value={dueDate}
          onValueChange={setDueDate}
        />
        <RadioGroup
          value={selectedPaymentOption}
          onValueChange={handleValueChange}
          options={paymentOptions}
        />
        <PrimaryButton title={'📄 Auto-fill from image'} onPress={pickImage} />
        <PrimaryButton title={'📸 Scan Invoice'} onPress={openScanner} />
      </ScrollView>
      <View>
        <PrimaryButton title={'Pay Invoice'} onPress={handlePayInvoice} />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: Spacing.three,
  },
});
