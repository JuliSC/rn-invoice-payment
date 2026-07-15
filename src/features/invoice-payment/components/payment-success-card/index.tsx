import { BorderRadius } from '@/shared/constants/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import { formatCurrency } from '@/shared/utils/currency';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
  paymentId: string;
  success: boolean;
  paymentOption: string;
  receiverName: string;
  amount: number;
  dueDate: string;
}

export const PaymentSuccessCard = ({
  paymentId,
  success,
  paymentOption,
  receiverName,
  amount,
  dueDate,
}: Props) => {
  const theme = useTheme();

  return (
    <View style={[styles.container, { borderColor: theme.border }]}>
      <Text>{success ? 'Success!' : 'Failure'}</Text>
      <Text>{paymentId}</Text>
      <Text>{paymentOption}</Text>
      <Text>{receiverName}</Text>
      <Text>{formatCurrency(amount)}</Text>
      <Text>{dueDate}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: BorderRadius.medium,
  },
});
