import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { fakerFR as faker } from '@faker-js/faker'
import type { Billionaire, Company } from '../src/features/billionaires/types.ts'

const COUNT = 50
const OUTPUT = new URL('../src/features/billionaires/mockBillionaires.json', import.meta.url)
const CATEGORIES = [
  'Agro-alimentaire',
  'Cosmétiques',
  'Distribution',
  'Finance',
  'Immobilier',
  'Industrie',
  'Luxe',
  'Mode',
  'Médias',
  'Santé',
  'Télécoms',
] as const

type BillionaireDraft = Omit<Billionaire, 'rank'>

faker.seed(15)

const listFormat = new Intl.ListFormat('fr', { type: 'conjunction' })

function createCompany(name: string): Company {
  return {
    name,
    revenue: faker.number.int({ min: 200, max: 20_000 }) * 1_000_000,
    sharePercentage: faker.number.float({ min: 5, max: 99, fractionDigits: 1 }),
    // Placeholder on purpose: never link visitors to real, unrelated websites
    sourceLink: '#',
  }
}

function createBiography(name: string, wealthCategory: string, companies: Company[]): string {
  const companyNames = listFormat.format(companies.map((company) => company.name))
  return (
    `${name} a bâti sa fortune principalement dans le secteur ${wealthCategory.toLowerCase()}. ` +
    `Son groupe contrôle notamment ${companyNames}. ` +
    'Texte provisoire : la biographie (parcours, origine de la fortune, prises de position ' +
    'publiques) sera rédigée à partir de sources vérifiées.'
  )
}

function createDraft(id: number): BillionaireDraft {
  const name = faker.person.fullName()
  const wealthCategory = faker.helpers.arrayElement(CATEGORIES)
  const companyCount = faker.number.int({ min: 1, max: 5 })
  const companies = faker.helpers
    .uniqueArray(() => faker.company.name(), companyCount)
    .map(createCompany)
  return {
    id,
    name,
    wealthCategory,
    wealth: faker.number.float({ min: 1, max: 200, fractionDigits: 2 }),
    birthDate: faker.date
      .between({ from: '1935-01-01', to: '1985-12-31' })
      .toISOString()
      .slice(0, 10),
    companies,
    biography: createBiography(name, wealthCategory, companies),
  }
}

const drafts = faker.helpers
  .uniqueArray(() => faker.number.int({ min: 1, max: 999 }), COUNT)
  .map(createDraft)

// Rank 1 = richest. The output keeps the generation order: the app sorts by rank.
const byWealth = drafts.toSorted((a, b) => b.wealth - a.wealth)

const billionaires = drafts.map(
  (draft): Billionaire => ({ ...draft, rank: byWealth.indexOf(draft) + 1 }),
)

writeFileSync(OUTPUT, JSON.stringify(billionaires, null, 2) + '\n')
console.log(`${String(COUNT)} billionaires written to ${fileURLToPath(OUTPUT)}`)
