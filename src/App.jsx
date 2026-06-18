import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import useAuthStore from './store/authStore'
import useThemeStore from './store/themeStore'
import GNB from './components/common/GNB'
import LandingPage from './pages/LandingPage'
import DashboardPage from './pages/DashboardPage'
import EditorPage from './pages/EditorPage'
import ExplorePage from './pages/ExplorePage'
import DetailPage from './pages/DetailPage'
import MyPage from './pages/MyPage'

function PrivateRoute({ children }) {
  const { user, loading } = useAuthStore()
  if (loading) return (
    <div className="flex items-center justify-center h-screen" style={{ color: 'var(--text-muted)' }}>
      로딩 중...
    </div>
  )
  return user ? children : <Navigate to="/" replace />
}

export default function App() {
  const { initAuth } = useAuthStore()
  const { initTheme } = useThemeStore()

  useEffect(() => {
    initAuth()
    initTheme()
  }, [])

  return (
    <BrowserRouter>
      <GNB />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/post/:postId" element={<DetailPage />} />
        <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
        <Route path="/editor/:postId" element={<PrivateRoute><EditorPage /></PrivateRoute>} />
        <Route path="/mypage" element={<PrivateRoute><MyPage /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  )
}