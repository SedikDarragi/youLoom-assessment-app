import { Link } from 'react-router-dom'

function MainPage() {
  return (
    <main className="page">
      <section className="card">
        <h1>Main Page</h1>
        <p>The API list and search bar will be added in Step 6.</p>
        <div className="page-links">
          <Link className="button-link" to="/users/1">
            Open sample detail
          </Link>
          <Link className="button-link button-link--secondary" to="/login">
            Go to Login
          </Link>
        </div>
      </section>
    </main>
  )
}

export default MainPage
