import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DEMO_PHONE, mockLogin } from '../services/auth.js'
import { validatePhone } from '../utils/validatePhone.js'

function LoginPage() {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()

    const validationError = validatePhone(phone)
    if (validationError) {
      setError(validationError)
      return
    }

    if (!mockLogin(phone)) {
      setError(`Invalid phone number. Use ${DEMO_PHONE} for this demo.`)
      return
    }

    setError('')
    navigate('/')
  }

  function handleChange(event) {
    setPhone(event.target.value)

    if (error) {
      setError('')
    }
  }

  return (
    <main className="page">
      <section className="card login-card">
        <h1>Login</h1>
        <p className="login-hint">
          Demo number: <strong>{DEMO_PHONE}</strong>
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="phone">Phone number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={phone}
              onChange={handleChange}
              placeholder="+254712345678"
              autoComplete="tel"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'phone-error' : undefined}
            />
            {error && (
              <p id="phone-error" className="error-text" role="alert">
                {error}
              </p>
            )}
          </div>

          <div className="page-links">
            <button className="button-link" type="submit">
              Log in
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default LoginPage
