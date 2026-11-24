import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

const DEMO_USER = { username: 'admin', password: 'ezoza2024' }

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('ms_auth')
    if (saved) {
      try {
        setUser(JSON.parse(saved))
      } catch {}
    }
    setLoading(false)
  }, [])

  const login = async (username, password) => {
    if (username === DEMO_USER.username && password === DEMO_USER.password) {
      const u = { username, role: 'admin' }
      setUser(u)
      localStorage.setItem('ms_auth', JSON.stringify(u))
      return { success: true }
    }
    return { success: false, error: 'Invalid credentials' }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('ms_auth')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)