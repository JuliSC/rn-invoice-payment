import { View } from 'react-native';
import { RadioButton } from '../radio-button';

type RadioValue = string | number;

export type RadioOption<T extends RadioValue> = {
  value: T;
  label: string;
};

type RadioGroupProps<T extends RadioValue> = {
  options: readonly RadioOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
};

export function RadioGroup<T extends RadioValue>({
  options,
  value,
  onValueChange,
}: RadioGroupProps<T>) {
  return (
    <View accessibilityRole="radiogroup">
      {options.map((option) => (
        <RadioButton
          key={option.value}
          value={option.value}
          label={option.label}
          selected={option.value === value}
          onPress={onValueChange}
        />
      ))}
    </View>
  );
}
