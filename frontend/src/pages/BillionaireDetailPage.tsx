import { Link, useParams } from 'react-router'
import { ArrowLeftIcon } from '../components/icons/ArrowLeftIcon'
import { PageHeading } from '../components/PageHeading'
import { BillionaireDetail } from '../features/billionaires/components/BillionaireDetail'
import { BILLIONAIRES } from '../features/billionaires/mockBillionaires'

export default function BillionaireDetailPage() {
  const { id } = useParams()
  const billionaire = BILLIONAIRES.find((item) => String(item.id) === id)

  return (
    <>
      <Link
        to="/fortunes"
        className="mb-4 inline-flex min-h-11 items-center gap-2 pr-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
      >
        <ArrowLeftIcon />
        Retour
      </Link>
      {billionaire ? (
        <BillionaireDetail billionaire={billionaire} />
      ) : (
        <>
          <PageHeading>Milliardaire introuvable</PageHeading>
          <p className="mt-4">Cette fiche n’existe pas ou a été supprimée.</p>
        </>
      )}
    </>
  )
}
