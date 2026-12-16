import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import LoginPage from './LoginPage.jsx'

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: jest.fn(),
  useLocation: jest.fn(),
}))

jest.mock('../context/useAuth.js', () => ({
  useAuth: jest.fn(),
}))

const mockNavigate = jest.fn()
const mockLogin = jest.fn()

beforeEach(() => {
  jest.clearAllMocks()

  useNavigate.mockReturnValue(mockNavigate)
  useLocation.mockReturnValue({ state: null })
  useAuth.mockReturnValue({
    isLoggedIn: false,
    login: mockLogin,
    logout: jest.fn(),
  })
})

describe('LoginPage', () => {
  test('shows an error and does not log in when the phone is missing', async () => {
    const user = userEvent.setup()
    render(<LoginPage />)

    await user.click(screen.getByRole('button', { name: /log in/i }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Phone number is required.',
    )
    expect(mockLogin).not.toHaveBeenCalled()
  })

  test('logs in and redirects for a valid demo phone number', async () => {
    const user = userEvent.setup()
    mockLogin.mockReturnValue(true)
    render(<LoginPage />)

    await user.type(screen.getByLabelText(/phone number/i), '+254712345678')
    await user.click(screen.getByRole('button', { name: /log in/i }))

    expect(mockLogin).toHaveBeenCalledWith('+254712345678')
    expect(mockNavigate).toHaveBeenCalledWith('/', { replace: true })
  })

  test('shows an error when the mock login rejects the number', async () => {
    const user = userEvent.setup()
    mockLogin.mockReturnValue(false)
    render(<LoginPage />)

    await user.type(screen.getByLabelText(/phone number/i), '+254700000000')
    await user.click(screen.getByRole('button', { name: /log in/i }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Use +254712345678 for this demo.',
    )
    expect(mockNavigate).not.toHaveBeenCalled()
  })
})
