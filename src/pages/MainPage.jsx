import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'

function MainPage() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Main Page</h1>
        <p>The API list and search bar will be added in Step 6.</p>
        <div className="page-links">
          <Link className="button-link" to="/users/1">
            Open sample detail
          </Link>
          <button
            className="button-link button-link--secondary"
            type="button"
            onClick={handleLogout}
          >
            Log out
          </button>
        </div>
      </section>
    </main>
  )
}

export default MainPage
