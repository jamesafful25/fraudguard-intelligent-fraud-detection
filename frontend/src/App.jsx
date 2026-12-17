
import { Routes, Route, Navigate } from 'react-router-dom'

import AppLayout from './layouts/AppLayout'

import Dashboard from './pages/Dashboard'
import FraudAlerts from './pages/FraudAlerts'
import Transactions from './pages/Transactions'
import FraudAssessment from './pages/FraudAssessment'
import ModelPerformance from './pages/ModelPerformance'
import ModelIntelligence from './pages/ModelIntelligence'
import RiskAnalytics from './pages/RiskAnalytics'
import Reports from './pages/Reports'

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />

        <Route path="dashboard" element={<Dashboard />} />
        <Route path="fraud-monitoring" element={<FraudAlerts />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="fraud-assessment" element={<FraudAssessment />} />
        <Route path="model-performance" element={<ModelPerformance />} />
        <Route path="model-intelligence" element={<ModelIntelligence />} />
        <Route path="risk-analytics" element={<RiskAnalytics />} />
        <Route path="reports" element={<Reports />} />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  )
}

export default App
