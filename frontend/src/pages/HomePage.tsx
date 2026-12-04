import { Link } from 'react-router'
import { PageHeading } from '../components/PageHeading'

export function HomePage() {
  return (
    <div className="flex flex-col items-start gap-6 pb-8 md:pb-16">
      <PageHeading visuallyHidden>Accueil</PageHeading>
      <p className="text-lg text-gray-700">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
        laboris nisi ut aliquip ex ea commodo consequat.
      </p>
      <Link
        to="/nos-actions"
        className="inline-flex min-h-11 items-center self-center rounded border-2 border-black bg-white px-5 font-semibold text-black uppercase hover:bg-gray-100 md:self-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
      >
        Découvrir notre action
      </Link>
    </div>
  )
}
