const MAX_BADGES = 3

interface CompanyBadgesProps {
  companies: readonly string[]
}

export function CompanyBadges({ companies }: CompanyBadgesProps) {
  if (companies.length === 0) return null

  return (
    // role="list" keeps list semantics in Safari/VoiceOver, which drops them with list-style: none
    <ul role="list" className="flex shrink-0 gap-1">
      {companies.slice(0, MAX_BADGES).map((company) => (
        <li
          key={company}
          className="size-8 rounded-full border border-gray-300 text-sm font-semibold"
        >
          <span
            aria-hidden="true"
            title={company}
            className="flex size-full cursor-default items-center justify-center"
          >
            {company.charAt(0).toUpperCase()}
          </span>
          <span className="sr-only">{company}</span>
        </li>
      ))}
    </ul>
  )
}
