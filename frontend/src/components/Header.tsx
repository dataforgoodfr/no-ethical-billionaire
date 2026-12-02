import { Link } from 'react-router'

export function Header() {
  return (
    <header className="mx-auto flex max-w-3xl justify-center px-4 md:justify-start">
      <Link to="/">
        <img src="/logo-neb.png" alt="No Ethical Billionaire" width={214} height={78} />
      </Link>
    </header>
  )
}
