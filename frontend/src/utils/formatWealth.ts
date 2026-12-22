const BILLION = 1_000_000_000

const euroFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

const compactFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  notation: 'compact',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function formatWealth(wealthInBillions: number): string {
  return euroFormatter.format(wealthInBillions * BILLION)
}

// 44_050_000_000 → "44,05 Md €"
export function formatEurosCompact(amountInEuros: number): string {
  return compactFormatter.format(amountInEuros)
}
