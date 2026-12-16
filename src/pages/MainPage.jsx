import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import UserCard from '../components/UserCard.jsx'
import { useAuth } from '../context/useAuth.js'
import { getUsers } from '../services/api.js'

function MainPage() {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const controller = new AbortController()

    getUsers(controller.signal)
      .then((data) => setUsers(data))
      .catch((requestError) => {
        if (requestError.name === 'AbortError') {
          return
        }

        setError(requestError.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [])

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase()

    return users.filter((user) =>
      [user.name, user.username, user.email, user.phone].some((field) =>
        String(field ?? '').toLowerCase().includes(query),
      ),
    )
  }, [users, search])

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <main className="page">
      <section className="card main-card">
        <div className="page-header">
          <div>
            <h1>Users</h1>
            <p>Search the list, then open a user to see details.</p>
          </div>
          <button
            className="button-link button-link--secondary"
            type="button"
            onClick={handleLogout}
          >
            Log out
          </button>
        </div>

        <SearchBar value={search} onChange={setSearch} />

        {loading && (
          <p className="status-message" role="status">
            Loading users…
          </p>
        )}

        {error && (
          <p className="status-message status-message--error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && filteredUsers.length === 0 && (
          <p className="status-message" role="status">
            No users match “{search.trim()}”.
          </p>
        )}

        {!loading && !error && filteredUsers.length > 0 && (
          <>
            <p className="result-count">
              {filteredUsers.length} of {users.length} users
            </p>
            <ul className="user-list">
              {filteredUsers.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </ul>
          </>
        )}
      </section>
    </main>
  )
}

export default MainPage
