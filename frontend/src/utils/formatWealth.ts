const BILLION = 1_000_000_000

const euroFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

export function formatWealth(wealthInBillions: number): string {
  return euroFormatter.format(wealthInBillions * BILLION)
}
