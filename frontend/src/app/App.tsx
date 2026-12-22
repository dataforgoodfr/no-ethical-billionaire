import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { RootLayout } from './RootLayout'
import { HomePage } from '../pages/HomePage'

const ActionsPage = lazy(() => import('../pages/ActionsPage'))
const BillionairesPage = lazy(() => import('../pages/BillionairesPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="nos-actions" element={<ActionsPage />} />
          <Route path="fortunes" element={<BillionairesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
