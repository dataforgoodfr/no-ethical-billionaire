import { formatEurosCompact } from '../../../utils/formatWealth'
import type { Company } from '../types'

const percentFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'percent',
  maximumFractionDigits: 2,
})

interface CompanyListProps {
  companies: readonly Company[]
}

export function CompanyList({ companies }: CompanyListProps) {
  if (companies.length === 0) {
    return <p>Aucune entreprise connue pour le moment.</p>
  }

  return (
    // role="list" keeps list semantics in Safari/VoiceOver, which drops them with list-style: none
    <ul role="list" className="grid grid-cols-2 gap-4">
      {companies.map(({ name, revenue, sharePercentage, sourceLink }) => (
        <li
          key={name}
          className="flex flex-col items-center gap-2 rounded-lg bg-card-peach p-3 text-center wrap-break-word hyphens-auto"
        >
          <span
            aria-hidden="true"
            className="flex size-12 items-center justify-center rounded-full border border-gray-300 bg-white text-lg font-semibold"
          >
            {name.charAt(0).toUpperCase()}
          </span>
          <h3 className="font-bold">{name}</h3>
          <p className="text-muted">
            <span className="block">{formatEurosCompact(revenue)}</span> de chiffre d’affaires
          </p>
          <p className="text-muted">
            <span className="block">{percentFormatter.format(sharePercentage / 100)}</span> des parts
            sociales
          </p>
          <a
            href={sourceLink}
            target="_blank"
            rel="noreferrer"
            className="mt-auto inline-flex min-h-11 items-center underline focus-visible:outline-2 focus-visible:outline-gray-900"
          >
            Source
            {/* TODO: update the accessible label once the source is known (e.g. "Source : Les Echos") */}
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
