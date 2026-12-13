import type { Billionaire } from '../types'
import { BillionaireCard } from './BillionaireCard'

interface BillionaireListProps {
  billionaires: readonly Billionaire[]
}

export function BillionaireList({ billionaires }: BillionaireListProps) {
  if (billionaires.length === 0) {
    return <p className="mt-6">Aucune fortune à afficher pour le moment.</p>
  }

  const sortedByRank = billionaires.toSorted((a, b) => a.rank - b.rank)

  return (
    // role="list" keeps list semantics in Safari/VoiceOver, which drops them with list-style: none
    <ol role="list" className="mt-6 flex flex-col gap-1 py-2">
      {sortedByRank.map((billionaire) => (
        <BillionaireCard key={billionaire.id} billionaire={billionaire} />
      ))}
    </ol>
  )
}
