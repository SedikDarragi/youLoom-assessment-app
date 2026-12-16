import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { getUserById } from '../services/api.js'

function BackToUsers() {
  return (
    <div className="detail-actions">
      <Link className="button-link" to="/">
        ← Back to Users
      </Link>
    </div>
  )
}

function UserDetail({ id }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    getUserById(id, controller.signal)
      .then((data) => {
        if (!data || !data.id) {
          setNotFound(true)
          return
        }

        setUser(data)
      })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') {
          return
        }

        if (requestError.status === 404) {
          setNotFound(true)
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
  }, [id])

  if (loading) {
    return (
      <PageShell className="detail-card">
        <p className="status-message" role="status">
          Loading user…
        </p>
      </PageShell>
    )
  }

  if (notFound) {
    return (
      <PageShell className="detail-card">
        <h1>User not found</h1>
        <p className="status-message">No user exists with id “{id}”.</p>
        <BackToUsers />
      </PageShell>
    )
  }

  if (error) {
    return (
      <PageShell className="detail-card">
        <h1>Could not load user</h1>
        <p className="status-message status-message--error" role="alert">
          {error}
        </p>
        <BackToUsers />
      </PageShell>
    )
  }

  const address = user.address
  const company = user.company
  const formattedAddress =
    [
      address?.street,
      address?.suite,
      [address?.city, address?.zipcode].filter(Boolean).join(' '),
    ]
      .filter(Boolean)
      .join(', ') || '—'

  return (
    <PageShell className="detail-card">
      <div className="detail-header">
        <span className="detail-avatar" aria-hidden="true">
          {user.name?.charAt(0) ?? '?'}
        </span>
        <div>
          <p className="detail-eyebrow">User #{user.id}</p>
          <h1>{user.name}</h1>
          <p className="detail-subtitle">@{user.username}</p>
        </div>
      </div>

      <dl className="detail-grid">
        <div className="detail-item">
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${user.email}`}>{user.email}</a>
          </dd>
        </div>
        <div className="detail-item">
          <dt>Phone</dt>
          <dd>
            <a href={`tel:${user.phone}`}>{user.phone}</a>
          </dd>
        </div>
        <div className="detail-item">
          <dt>Website</dt>
          <dd>
            {user.website ? (
              <a
                href={`https://${user.website}`}
                target="_blank"
                rel="noreferrer"
              >
                {user.website}
              </a>
            ) : (
              '—'
            )}
          </dd>
        </div>
        <div className="detail-item">
          <dt>Address</dt>
          <dd>{formattedAddress}</dd>
        </div>
        <div className="detail-item detail-item--wide">
          <dt>Company</dt>
          <dd>{company?.name || '—'}</dd>
          {company?.catchPhrase && (
            <p className="detail-note">“{company.catchPhrase}”</p>
          )}
        </div>
      </dl>

      <BackToUsers />
    </PageShell>
  )
}

function DetailPage() {
  const { id } = useParams()
  return <UserDetail key={id} id={id} />
}

export default DetailPage
