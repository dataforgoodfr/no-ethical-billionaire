import { Link } from 'react-router'
import { formatWealth } from '../../../utils/formatWealth'
import { PLACEHOLDER_PORTRAIT } from '../../../utils/placeholderPortrait'
import type { Billionaire } from '../types'

interface BillionaireCardProps {
  billionaire: Billionaire
}

export function BillionaireCard({ billionaire }: BillionaireCardProps) {
  const { id, rank, name, wealthCategory, wealth } = billionaire

  return (
    <li>
      <Link
        to={`/fortunes/${String(id)}`}
        className="flex items-center gap-2 bg-white px-2 py-5 hover:bg-gray-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gray-900"
      >
        {/* TODO: accent-pink on white is 3.65:1, below the 4.5:1 WCAG AA needs for 14px text */}
        <p className="w-8 shrink-0 text-center text-sm leading-none font-bold text-accent-pink">
          <span className="sr-only">Rang </span>
          <span aria-hidden="true">#</span>
          {rank}
        </p>
        <img
          src={PLACEHOLDER_PORTRAIT}
          alt=""
          width={48}
          height={48}
          className="size-12 shrink-0 rounded-full"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1 wrap-break-word">
          <p className="text-2xs leading-none font-medium text-muted uppercase">{wealthCategory}</p>
          <h2 className="text-sm leading-tight font-semibold text-gray-900">{name}</h2>
          <p className="text-xs leading-none text-gray-900">{formatWealth(wealth)}</p>
        </div>
        <ChevronIcon />
      </Link>
    </li>
  )
}

function ChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={24}
      height={24}
      className="size-6 shrink-0 fill-none stroke-muted stroke-2"
    >
      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
