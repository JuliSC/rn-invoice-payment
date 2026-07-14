import { useCallback, useMemo } from 'react';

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
  const text = useMemo(() => {
    return value?.toString() ?? '';
  }, [value]);

  const handleChangeText = useCallback(
    (text: string) => {
      if (text === '') {
        onChangeValue(undefined);
        return;
      }

      const number = Number(text);

      if (!Number.isNaN(number)) {
        onChangeValue(number);
      }
    },
    [onChangeValue],
  );

  return (
    <TextField
      {...props}
      value={text}
      onChangeText={handleChangeText}
      keyboardType="numeric"
    />
  );
};
