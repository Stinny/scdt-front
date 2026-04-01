import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAccount } from 'wagmi'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'

function ProtectedRoute({ children }) {
  const { isConnected } = useAccount()
  return isConnected ? children : <Navigate to="/" replace />
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-950 font-sans">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
