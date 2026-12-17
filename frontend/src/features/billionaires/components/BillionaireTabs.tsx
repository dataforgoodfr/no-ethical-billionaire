import { useId } from 'react'
import { Tabs } from '../../../components/Tabs'
import type { Company } from '../types'
import { CompanyList } from './CompanyList'

interface BillionaireTabsProps {
  companies: readonly Company[]
}

export function BillionaireTabs({ companies }: BillionaireTabsProps) {
  const headingId = useId()

  const tabs = [
    { id: 'entreprises', label: 'Entreprises', content: <CompanyList companies={companies} /> },
    // TODO: placeholder tabs, fill them once their data is known
    { id: 'fiscalite', label: 'Fiscalité', content: <p>[Contenu à venir]</p> },
    { id: 'droits-humains', label: 'Droits humains', content: <p>[Contenu à venir]</p> },
  ]

  return (
    <section aria-labelledby={headingId} className="w-full text-left">
      <h2 id={headingId} className="sr-only">
        Indicateurs
      </h2>
      <Tabs tabs={tabs} labelledBy={headingId} />
    </section>
  )
}
