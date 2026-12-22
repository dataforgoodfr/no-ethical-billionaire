export interface Billionaire {
  id: number
  rank: number
  name: string
  // TODO: string-literal union once categories are confirmed (e.g. 'Mode')
  wealthCategory: string
  // In billions of euros
  wealth: number
}
