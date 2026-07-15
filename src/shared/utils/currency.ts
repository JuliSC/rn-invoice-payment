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
