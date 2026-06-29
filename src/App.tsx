import { Navigate, Route, Routes } from 'react-router-dom'

export default function App() {
  return (
    <Routes>
      <Route path="/new-case" element={<div>New Case (placeholder)</div>} />
      <Route path="/case/avery-monroe" element={<div>Case View (placeholder)</div>} />
      <Route path="*" element={<Navigate to="/case/avery-monroe" replace />} />
    </Routes>
  )
}
