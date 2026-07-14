import { BorderRadius, FontSize, Spacing } from '@/shared/constants/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import {
  DateTimePicker,
  DateTimePickerChangeEvent,
} from '@expo/ui/community/datetime-picker';
import { useCallback, useMemo, useState } from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';

interface Props {
  title: string;
  value: Date;
  onValueChange: (date: Date) => void;
  style?: StyleProp<ViewStyle>;
}

export const DateField = ({ title, value, onValueChange, style }: Props) => {
  const [showPicker, setShowPicker] = useState(false);
  const theme = useTheme();

  const handleValueChange = useCallback(
    (_: DateTimePickerChangeEvent, date: Date) => {
      setShowPicker(false);
      onValueChange(date);
    },
    [onValueChange],
  );

  const formattedDate = useMemo(
    () =>
      value.toLocaleDateString(undefined, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
    [value],
  );

  return (
    <>
      <Pressable
        onPress={() => setShowPicker(true)}
        style={[
          styles.field,
          {
            borderColor: theme.textSecondary,
          },
          style,
        ]}
      >
        <Text style={styles.title}>{title}</Text>
        <Text>{formattedDate}</Text>
      </Pressable>
      {showPicker && (
        <DateTimePicker
          value={value}
          mode="date"
          onValueChange={handleValueChange}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  field: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: FontSize.xs,
    opacity: 0.6,
  },
});
