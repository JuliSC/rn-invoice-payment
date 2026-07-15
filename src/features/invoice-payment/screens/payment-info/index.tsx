import { CurrencyField } from '@/shared/components/currency-field';
import { DateField } from '@/shared/components/date-field';
import { PrimaryButton } from '@/shared/components/primary-button';
import { Screen } from '@/shared/components/screen';
import { TextField } from '@/shared/components/text-field';
import { Spacing } from '@/shared/constants/theme';
import { usePickImage } from '@/shared/hooks/use-pick-image';
import { useDocumentScanner } from '@/shared/hooks/use-scan-document';
import { router } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { parseInvoice } from '../../services/parse-invoice';
import { usePayInvoiceStore } from '../../store';

export const PaymentInfoScreen = () => {
  const {
    receiverName,
    amount,
    dueDate,
    setReceiverName,
    setAmount,
    setDueDate,
  } = usePayInvoiceStore();

  const processPickedImage = useCallback(
    async (uri: string) => {
      try {
        const result = await parseInvoice(uri);
        if (result.amount) setAmount(result.amount);
        if (result.receiverName) setReceiverName(result.receiverName);
        if (result.dueDate) setDueDate(result.dueDate);
      } catch (error) {
        console.error('Error recognizing text:', error);
      }
    },
    [setAmount, setDueDate, setReceiverName],
  );

  const { openScanner } = useDocumentScanner({
    onDocumentScanned: processPickedImage,
  });

  const { pickImage } = usePickImage({ onImagePicked: processPickedImage });

  const handleContinue = useCallback(() => router.push('/payment-options'), []);

  const isButtonDisabled = useMemo(() => {
    return !receiverName || !amount;
  }, [amount, receiverName]);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container}>
        <TextField
          label="Receiver"
          value={receiverName}
          placeholder="Receiver..."
          onChangeText={setReceiverName}
        />
        <CurrencyField
          value={amount}
          onChangeValue={setAmount}
          placeholder="Amount..."
          label="Amount"
        />
        <DateField
          title="Select date"
          value={dueDate}
          onValueChange={setDueDate}
        />

        <PrimaryButton title={'📄 Auto-fill from image'} onPress={pickImage} />
        <PrimaryButton title={'📸 Scan Invoice'} onPress={openScanner} />
      </ScrollView>
      <View>
        <PrimaryButton
          title={'Continue'}
          onPress={handleContinue}
          disabled={isButtonDisabled}
        />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: Spacing.three,
  },
});
