export function formatCurrency(
  amountInMinorUnits: number,
  currency = 'SEK',
  locale = 'sv-SE',
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amountInMinorUnits / 100);
}

export function formatMinorUnits(minorUnits: number): string {
  return (minorUnits / 100).toFixed(2);
}
