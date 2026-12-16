import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'

function AppHeader() {
  const { isLoggedIn, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="app-header">
      <Link className="app-header__brand" to={isLoggedIn ? '/' : '/login'}>
        YouBloom<span>.</span>
      </Link>

      {isLoggedIn && (
        <button
          className="button-link button-link--secondary app-header__logout"
          type="button"
          onClick={handleLogout}
        >
          Log out
        </button>
      )}
    </header>
  )
}

export default AppHeader
