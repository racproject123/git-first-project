import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

const STORAGE_KEY = 'vigil_user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    setLoading(false)
  }, [])

  // NOTE: this is a mocked auth flow so the app is fully runnable without a
  // backend. Swap the body of login/signup for real calls to your API,
  // e.g. `await fetch('/api/login', { method: 'POST', body: ... })`.
  async function login({ email, password }) {
    if (!email || !password) throw new Error('Enter your email and password.')
    if (password.length < 6) throw new Error('That password looks incorrect.')
    const fakeUser = { name: email.split('@')[0], email }
    await delay(500)
    setUser(fakeUser)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fakeUser))
    return fakeUser
  }

  async function signup({ name, email, password }) {
    if (!name || !email || !password) throw new Error('Fill in every field to continue.')
    if (password.length < 6) throw new Error('Use at least 6 characters.')
    const newUser = { name, email }
    await delay(500)
    setUser(newUser)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
    return newUser
  }

  function logout() {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
