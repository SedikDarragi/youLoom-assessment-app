import { Link, useParams } from 'react-router-dom'

function DetailPage() {
  const { id } = useParams()

  return (
    <main className="page">
      <section className="card">
        <h1>Detail Page</h1>
        <p>
          Details for item <strong>#{id}</strong> will be loaded here in Step 7.
        </p>
        <div className="page-links">
          <Link className="button-link" to="/">
            ← Back to Main Page
          </Link>
        </div>
      </section>
    </main>
  )
}

export default DetailPage
