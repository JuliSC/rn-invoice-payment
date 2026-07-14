import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Spacing } from '@/shared/constants/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import { useCallback } from 'react';

type RadioValue = string | number;

type RadioButtonProps<T extends RadioValue> = {
  value: T;
  label: string;
  selected: boolean;
  onPress: (value: T) => void;
};

export const RadioButton = <T extends RadioValue>({
  value,
  label,
  selected,
  onPress,
}: RadioButtonProps<T>) => {
  const theme = useTheme();

  const handlePress = useCallback(() => {
    onPress(value);
  }, [onPress, value]);

  return (
    <Pressable
      onPress={handlePress}
      style={styles.container}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
    >
      <View
        style={[
          styles.outer,
          { borderColor: theme.textSecondary },
          selected && { borderColor: theme.info },
        ]}
      >
        {selected && (
          <View style={[styles.inner, { backgroundColor: theme.info }]} />
        )}
      </View>

      <Text>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  outer: {
    width: Spacing.four,
    height: Spacing.four,
    borderRadius: Spacing.four / 2,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inner: {
    width: Spacing.two,
    height: Spacing.two,
    borderRadius: Spacing.two / 2,
  },
});
