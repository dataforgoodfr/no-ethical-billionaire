import { PageHeading } from '../components/PageHeading'
import { BillionaireList } from '../features/billionaires/components/BillionaireList'
import { BILLIONAIRES } from '../features/billionaires/mockBillionaires'

export default function BillionairesPage() {
  return (
    <>
      <PageHeading>Tous les milliardaires français</PageHeading>
      <BillionaireList billionaires={BILLIONAIRES} />
    </>
  )
}
