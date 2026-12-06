
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import CreateReportPage from './pages/CreateReportPage'
import ReportHistoryPage from './pages/ReportHistoryPage'
import ReportDetailPage from './pages/ReportDetailPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import TrackReportPage from './pages/TrackReportPage'
import PublicReportDetailPage from './pages/PublicReportDetailPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/reports/create" element={<CreateReportPage />} />
      <Route path="/reports" element={<ReportHistoryPage />} />
      <Route path="/reports/:id" element={<ReportDetailPage />} />
      <Route path="/track" element={<TrackReportPage />} />
      <Route path="/track/:id" element={<PublicReportDetailPage />} />
      <Route path="/admin" element={<AdminDashboardPage />} />
    </Routes>
  )
}

export default App

