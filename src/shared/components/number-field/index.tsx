import { useCallback, useMemo, useState } from 'react';

import { TextField } from './../text-field';

type NumberFieldProps = Omit<
  React.ComponentProps<typeof TextField>,
  'value' | 'onChangeText' | 'keyboardType'
> & {
  value: number | undefined;
  onChangeValue: (value: number | undefined) => void;
};

export const NumberField = ({
  value,
  onChangeValue,
  ...props
}: NumberFieldProps) => {
  const [editingText, setEditingText] = useState<string>();

  const text = useMemo(
    () => editingText ?? value?.toString() ?? '',
    [editingText, value],
  );

  const handleChangeText = useCallback(
    (text: string) => {
      setEditingText(text);

      if (text === '') {
        onChangeValue(undefined);
        return;
      }

      const normalized = text.replace(',', '.');
      const number = Number(normalized);

      if (!Number.isNaN(number)) {
        onChangeValue(number);
      }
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
