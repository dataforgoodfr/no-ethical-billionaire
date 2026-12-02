import { Fragment } from 'react'
import { PageHeading } from '../components/PageHeading'

interface ActionSection {
  id: string
  title: string
  body: string
}

const PLACEHOLDER_TEXT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'

const SECTIONS: readonly ActionSection[] = [
  { id: 'plaidoyer', title: 'Notre plaidoyer', body: PLACEHOLDER_TEXT },
  { id: 'sources', title: 'Nos sources', body: PLACEHOLDER_TEXT },
  { id: 'methodologie', title: 'Notre méthodologie', body: PLACEHOLDER_TEXT },
  { id: 'ressources', title: 'Ressources utiles', body: PLACEHOLDER_TEXT },
]

export default function ActionsPage() {
  return (
    <>
      <PageHeading documentTitle="Nos actions">Découvrez notre action</PageHeading>
      {SECTIONS.map(({ id, title, body }, index) => (
        <Fragment key={id}>
          {index > 0 && <hr className="mt-6 border-gray-300" />}
          <section aria-labelledby={id} className="mt-6">
            <details>
              <summary className="min-h-11 cursor-pointer py-2.5">
                <h2 id={id} className="inline text-xl font-bold">
                  {title}
                </h2>
              </summary>
              <p className="mt-2">{body}</p>
            </details>
          </section>
        </Fragment>
      ))}
    </>
  )
}
