export interface Company {
  name: string
  // TODO: unit and year to confirm with the team (annual revenues in euros for now)
  revenues: number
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
  // ISO 8601 date (YYYY-MM-DD): the age is computed from it so it never goes stale
  birthDate: string
  company: Company[]
  // TODO: field name to confirm with the team (life story, shown in full on the detail page)
  biography: string
}
