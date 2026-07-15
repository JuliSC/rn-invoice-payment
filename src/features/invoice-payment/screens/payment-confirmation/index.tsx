import { ErrorScreen } from '@/shared/components/error-screen';
import { PrimaryButton } from '@/shared/components/primary-button';
import { Screen } from '@/shared/components/screen';
import { BorderRadius } from '@/shared/constants/theme';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { usePayInvoice } from '../../hooks/mutations/use-pay-invoice';
import { usePayInvoiceStore } from '../../store';

export const PaymentConfirmationScreen = () => {
  const { receiverName, amount, dueDate, selectedPaymentOption } =
    usePayInvoiceStore();

  const { mutate, error, reset } = usePayInvoice({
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

  console.log({ error });

  if (error) {
    return (
      <ErrorScreen
        description={error.message}
        errorCode={error.code}
        primaryButtonTitle={'Back to confirmation'}
        onPrimaryPress={reset}
      />
    );
  }

  return (
    <Screen style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          style={styles.image}
          source={require('@/assets/images/real-id-logo.png')}
        />
      </View>
      <View>
        <PrimaryButton title={'Confirm Payment'} onPress={handlePayInvoice} />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flexGrow: 1,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: BorderRadius.large,
  },
});
