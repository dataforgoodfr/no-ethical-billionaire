import { Link } from 'react-router'
import { PageHeading } from '../components/PageHeading'

export default function NotFoundPage() {
  return (
    <>
      <PageHeading>Page introuvable</PageHeading>
      <p className="mt-4">Cette page n’existe pas ou a été déplacée.</p>
      <p className="mt-4">
        <Link to="/" className="underline">
          Retour à l’accueil
        </Link>
      </p>
    </>
  )
}
