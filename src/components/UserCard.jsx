import { Link } from 'react-router-dom'

function UserCard({ user }) {
  return (
    <li className="user-card">
      <Link className="user-card__link" to={`/users/${user.id}`}>
        <span className="user-card__avatar" aria-hidden="true">
          {user.name.charAt(0)}
        </span>
        <span className="user-card__body">
          <strong className="user-card__name">{user.name}</strong>
          <span className="user-card__meta">{user.email}</span>
          <span className="user-card__meta">
            @{user.username} · {user.phone}
          </span>
        </span>
        <span className="user-card__arrow" aria-hidden="true">
          →
        </span>
      </Link>
    </li>
  )
}

export default UserCard
