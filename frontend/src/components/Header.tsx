import { Link, NavLink } from 'react-router'

const NAV_ITEMS = [
  { to: '/', label: 'Accueil' },
  { to: '/nos-actions', label: 'Notre action' },
  { to: '/fortunes', label: 'Les 50 plus grandes fortunes' },
] as const

export function Header() {
  return (
    <header className="mx-auto flex max-w-3xl flex-col items-center px-4 md:flex-row md:justify-between">
      <Link to="/">
        <img src="/logo-neb.png" alt="No Ethical Billionaire" width={214} height={78} />
      </Link>
      <nav aria-label="Menu principal">
        {/* role="list" keeps list semantics in Safari/VoiceOver, which drops them with list-style: none */}
        <ul role="list" className="flex flex-wrap justify-center gap-x-4">
          {NAV_ITEMS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `inline-flex min-h-11 items-center px-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 ${isActive ? 'font-bold underline' : 'hover:underline'}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
