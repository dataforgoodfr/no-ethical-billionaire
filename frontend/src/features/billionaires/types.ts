export interface Company {
  name: string
  // TODO: unit to confirm
  revenue: number
  // Billionaire's share of the company, from 0 to 100
  sharePercentage: number
  sourceLink: string
}

export interface Billionaire {
  id: number
  rank: number
  name: string
  // TODO: string-literal union once categories are confirmed (e.g. 'Mode')
  wealthCategory: string
  // In billions of euros
  wealth: number
  // ISO 8601 date (YYYY-MM-DD)
  birthDate: string
  companies: Company[]
  // TODO: field name to confirm (life story, shown in full on the detail page)
  biography: string
}
