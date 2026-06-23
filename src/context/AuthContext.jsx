import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext(null)

export const useAuth = () => useContext(AuthContext)

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api' })

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const saved = localStorage.getItem('user')
    if (token && saved) {
      setUser(JSON.parse(saved))
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
    setLoading(false)
  }, [])

  const signIn = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem('token', data.token)
      const userData = { ...data.user, _id: data.user._id?.toString?.() ?? data.user._id }
      localStorage.setItem('user', JSON.stringify(userData))
      api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`
      setUser(userData)
      return { data: data.user, error: null }
    } catch (err) {
      return { data: null, error: { message: err.response?.data?.message || 'Login failed' } }
    }
  }

  const signUp = async (email, password, name) => {
    try {
      const { data } = await api.post('/auth/register', { name, email, password })
      return { data: data.user, error: null }
    } catch (err) {
      return { data: null, error: { message: err.response?.data?.message || 'Registration failed' } }
    }
  }

  const signOut = async () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    delete api.defaults.headers.common['Authorization']
    setUser(null)
    return { error: null }
  }

  return (
    <AuthContext.Provider value={{ user, session: user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}
