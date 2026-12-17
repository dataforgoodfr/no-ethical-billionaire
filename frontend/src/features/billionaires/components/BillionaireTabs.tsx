import { Tabs } from '../../../components/Tabs'
import type { Company } from '../types'
import { CompanyList } from './CompanyList'

interface BillionaireTabsProps {
  companies: readonly Company[]
}

export function BillionaireTabs({ companies }: BillionaireTabsProps) {
  const tabs = [
    { id: 'entreprises', label: 'Entreprises', content: <CompanyList companies={companies} /> },
    // TODO: placeholder tabs
    { id: 'fiscalite', label: 'Fiscalité', content: <p>[Contenu à venir]</p> },
    { id: 'droits-humains', label: 'Droits humains', content: <p>[Contenu à venir]</p> },
  ].map((tab) => ({
    ...tab,
    // Wraps the tab content, prepending a screen-reader-only heading
    content: (
      <>
        <h2 className="sr-only">{tab.label}</h2>
        {tab.content}
      </>
    ),
  }))

  return (
    <div className="w-full text-left">
      <Tabs tabs={tabs} />
    </div>
  )
}
