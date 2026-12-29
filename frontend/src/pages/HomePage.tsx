import { ButtonLink } from '../components/ButtonLink'
import { PageHeading } from '../components/PageHeading'

export function HomePage() {
  return (
    <div className="flex flex-col items-center gap-6 pb-8 md:pb-16">
      <PageHeading visuallyHidden>Accueil</PageHeading>
      <p className="text-lg text-gray-700">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
        laboris nisi ut aliquip ex ea commodo consequat. Ut enim ad minim veniam, quis nostrud
        exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
      <ButtonLink to="/nos-actions">Découvrir notre action</ButtonLink>
      <p className="text-lg text-gray-700">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
        laboris nisi ut aliquip ex ea commodo consequat.
      </p>
      <ButtonLink to="/fortunes" variant="secondary">
        Découvrir les fortunes
      </ButtonLink>
    </div>
  )
}
