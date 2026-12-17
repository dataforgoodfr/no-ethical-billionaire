import { Link, useParams } from 'react-router'
import { PageHeading } from '../components/PageHeading'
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
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width={24}
          height={24}
          className="size-6 fill-none stroke-current stroke-2"
        >
          <path d="M19 12H5m6-6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Retour au classement
      </Link>
      {billionaire ? (
        <PageHeading>{billionaire.name}</PageHeading>
      ) : (
        <>
          <PageHeading>Milliardaire introuvable</PageHeading>
          <p className="mt-4">Cette fiche n’existe pas ou a été supprimée.</p>
        </>
      )}
    </>
  )
}
