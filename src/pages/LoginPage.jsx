import { Link } from 'react-router-dom'

function LoginPage() {
  return (
    <main className="page">
      <section className="card">
        <h1>Login</h1>
        <p>Phone number validation and mock login will be added in Step 3.</p>
        <div className="page-links">
          <Link className="button-link" to="/">
            Continue to Main Page
          </Link>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
