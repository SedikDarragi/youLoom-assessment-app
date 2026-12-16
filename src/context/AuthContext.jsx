import { useState } from 'react'
import { mockLogin } from '../services/auth.js'
import { AuthContext } from './authContext.js'

const STORAGE_KEY = 'youbloom:isLoggedIn'

function readStoredAuth() {
  return localStorage.getItem(STORAGE_KEY) === 'true'
}

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(readStoredAuth)

  function login(phone) {
    if (!mockLogin(phone)) {
      return false
    }

    setIsLoggedIn(true)
    localStorage.setItem(STORAGE_KEY, 'true')
    return true
  }

  function logout() {
    setIsLoggedIn(false)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
