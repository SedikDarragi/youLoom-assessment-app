import { Link, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import DetailPage from './pages/DetailPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import MainPage from './pages/MainPage.jsx'

function NotFoundPage() {
  return (
    <main className="page">
      <section className="card">
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <div className="page-links">
          <Link className="button-link" to="/">
            Back to Main Page
          </Link>
        </div>
      </section>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainPage />
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/users/:id"
        element={
          <ProtectedRoute>
            <DetailPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
