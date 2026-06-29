import { Navigate, Route, Routes } from 'react-router-dom'
import { CasePage } from './pages/CasePage'
import { NewCasePage } from './pages/NewCasePage'

export default function App() {
  return (
    <Routes>
      <Route path="/new-case" element={<NewCasePage />} />
      <Route path="/case/avery-monroe" element={<CasePage />} />
      <Route path="*" element={<Navigate to="/case/avery-monroe" replace />} />
    </Routes>
  )
}
