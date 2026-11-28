import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { HomePage } from '@/pages/HomePage'
import { AnalyzePage } from '@/pages/AnalyzePage'
import { ResultsPage } from '@/pages/ResultsPage'
import { EvaluationPage } from '@/pages/EvaluationPage'
import { MethodologyPage } from '@/pages/MethodologyPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/"            element={<HomePage />} />
          <Route path="/analyze"     element={<AnalyzePage />} />
          <Route path="/results"     element={<ResultsPage />} />
          <Route path="/evaluation"  element={<EvaluationPage />} />
          <Route path="/methodology" element={<MethodologyPage />} />
          <Route path="*"            element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
