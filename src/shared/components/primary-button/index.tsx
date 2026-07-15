import { BorderRadius, FontSize, Spacing } from '@/shared/constants/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import { useMemo } from 'react';
import {
  Platform,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';

interface Props {
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

export const PrimaryButton = ({
  title,
  onPress,
  style,
  disabled = false,
}: Props) => {
  const theme = useTheme();

  const themedStyle = useMemo(
    () => ({
      backgroundColor: theme.primary,
    }),
    [theme.primary],
  );

  const pressedStyle = useMemo(
    () => ({
      backgroundColor:
        Platform.OS === 'ios' ? theme.primaryPressed : theme.primary,
    }),
    [theme.primary, theme.primaryPressed],
  );

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        themedStyle,
        disabled && styles.disabled,
        style,
        pressed && pressedStyle,
      ]}
      onPress={onPress}
      disabled={disabled}
      android_ripple={{ color: theme.androidRipple }}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: Spacing.three,
    borderRadius: BorderRadius.medium,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: FontSize.md,
  },
  disabled: {
    opacity: 0.6,
  },
});
