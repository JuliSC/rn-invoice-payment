import { FontSize, Spacing } from '@/shared/constants/theme';
import { StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../primary-button';
import { Screen } from '../screen';

interface Props {
  description?: string;
  errorCode?: string;
  primaryButtonTitle: string;
  onPrimaryPress: () => void;
}

export const ErrorScreen = ({
  primaryButtonTitle,
  onPrimaryPress,
  description = 'Something went wrong',
  errorCode = '0000',
}: Props) => {
  return (
    <Screen>
      <View style={styles.errorContainer}>
        <Text style={styles.errorIcon}>❗️</Text>
        <Text style={styles.errorCode}>{errorCode}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
      <PrimaryButton onPress={onPrimaryPress} title={primaryButtonTitle} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  errorContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
    flexGrow: 1,
  },
  errorIcon: {
    fontSize: FontSize['4xl'],
  },
  errorCode: {
    fontSize: FontSize['2xl'],
    fontWeight: 'bold',
  },
  description: {
    fontSize: FontSize.lg,
  },
});
