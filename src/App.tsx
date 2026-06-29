import { Navigate, Route, Routes } from 'react-router-dom'
import { CasePage } from './pages/CasePage'

export default function App() {
  return (
    <Routes>
      <Route path="/new-case" element={<div>New Case (placeholder)</div>} />
      <Route path="/case/avery-monroe" element={<CasePage />} />
      <Route path="*" element={<Navigate to="/case/avery-monroe" replace />} />
    </Routes>
  )
}
