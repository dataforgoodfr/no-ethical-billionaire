import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { Header } from '../components/Header'

export function RootLayout() {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:inline-block focus:p-3"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" tabIndex={-1} className="mx-auto max-w-3xl px-4 py-6 outline-none">
        <Suspense fallback={<p role="status">Chargement…</p>}>
          <Outlet />
        </Suspense>
      </main>
    </>
  )
}
