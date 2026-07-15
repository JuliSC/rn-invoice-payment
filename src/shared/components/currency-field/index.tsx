import { useCallback, useMemo, useState } from 'react';

import { formatMinorUnits } from '@/shared/utils/currency';
import { TextField } from './../text-field';

type CurrencyFieldProps = Omit<
  React.ComponentProps<typeof TextField>,
  'value' | 'onChangeText' | 'keyboardType'
> & {
  value: number | undefined;
  onChangeValue: (value: number | undefined) => void;
};

function parseCurrencyInput(text: string): number | undefined {
  const normalized = text
    .trim()
    .replace(',', '.')
    .replace(/[^0-9.]/g, '');

  if (normalized === '') {
    return undefined;
  }

  const amount = Number(normalized);

  if (Number.isNaN(amount)) {
    return undefined;
  }

  return Math.round(amount * 100);
}

export const CurrencyField = ({
  value,
  onChangeValue,
  ...props
}: CurrencyFieldProps) => {
  const [editingText, setEditingText] = useState<string>();

  const text = useMemo(
    () => editingText ?? (value === undefined ? '' : formatMinorUnits(value)),
    [editingText, value],
  );

  const handleChangeText = useCallback(
    (text: string) => {
      setEditingText(text);
      onChangeValue(parseCurrencyInput(text));
    },
    [onChangeValue],
  );

  const handleBlur = useCallback(() => {
    setEditingText(undefined);
  }, []);

  return (
    <TextField
      {...props}
      value={text}
      onChangeText={handleChangeText}
      onBlur={handleBlur}
      keyboardType="decimal-pad"
    />
  );
};
