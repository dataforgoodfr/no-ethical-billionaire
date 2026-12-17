const BILLION = 1_000_000_000

const euroFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

// No currency style here: with it, compact notation abbreviates to "Md €"
const compactFormatter = new Intl.NumberFormat('fr-FR', {
  notation: 'compact',
  compactDisplay: 'long',
  maximumFractionDigits: 2,
})

export function formatWealth(wealthInBillions: number): string {
  return euroFormatter.format(wealthInBillions * BILLION)
}

// 44_050_000_000 → "44,05 milliards €"
export function formatEurosCompact(amountInEuros: number): string {
  return `${compactFormatter.format(amountInEuros)} €`
}
