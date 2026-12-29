import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { HomePage } from '../pages/HomePage'
import { RootLayout } from './RootLayout'

const ActionsPage = lazy(() => import('../pages/ActionsPage'))
const BillionairesPage = lazy(() => import('../pages/BillionairesPage'))
const BillionaireDetailPage = lazy(() => import('../pages/BillionaireDetailPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="nos-actions" element={<ActionsPage />} />
          <Route path="fortunes" element={<BillionairesPage />} />
          <Route path="fortunes/:id" element={<BillionaireDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
