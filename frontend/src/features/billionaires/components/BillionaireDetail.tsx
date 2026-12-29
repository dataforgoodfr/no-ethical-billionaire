import { PageHeading } from '../../../components/PageHeading'
import { formatWealth } from '../../../utils/formatWealth'
import { getAge } from '../../../utils/getAge'
import { PLACEHOLDER_PORTRAIT } from '../../../utils/placeholderPortrait'
import type { Billionaire } from '../types'
import { BillionaireTabs } from './BillionaireTabs'
import { ShareButton } from './ShareButton'

interface BillionaireDetailProps {
  billionaire: Billionaire
}

export function BillionaireDetail({ billionaire }: BillionaireDetailProps) {
  const { name, wealth, birthDate, companies, biography } = billionaire

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="flex w-full items-center justify-center gap-4 text-left">
        <img
          src={PLACEHOLDER_PORTRAIT}
          alt=""
          width={120}
          height={120}
          className="size-24 shrink-0 rounded-full md:size-30"
        />
        <div className="min-w-0 wrap-break-word">
          <PageHeading>{name}</PageHeading>
        </div>
      </div>
      <dl className="flex w-full flex-wrap justify-around gap-x-4 gap-y-2">
        <Stat label="Âge" value={String(getAge(birthDate))} />
        <Stat label="Fortune" value={formatWealth(wealth)} />
        <Stat label="Entreprises" value={String(companies.length)} />
      </dl>
      <ShareButton />
      <p className="text-justify">{biography}</p>
      <BillionaireTabs companies={companies} />
    </div>
  )
}

interface StatProps {
  label: string
  value: string
}

function Stat({ label, value }: StatProps) {
  return (
    // Label first for screen readers, shown under the value
    <div className="flex flex-col-reverse">
      <dt className="text-muted">{label}</dt>
      <dd className="text-lg font-bold">{value}</dd>
    </div>
  )
}
