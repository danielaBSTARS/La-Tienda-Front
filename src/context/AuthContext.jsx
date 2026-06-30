import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('latienda_token'))
  const [nombre, setNombre] = useState(() => localStorage.getItem('latienda_nombre') || '')

  useEffect(() => {
    if (token) localStorage.setItem('latienda_token', token)
    else localStorage.removeItem('latienda_token')
  }, [token])

  useEffect(() => {
    if (nombre) localStorage.setItem('latienda_nombre', nombre)
    else localStorage.removeItem('latienda_nombre')
  }, [nombre])

  function login(newToken, userName) {
    setToken(newToken)
    setNombre(userName || '')
  }

  function logout() {
    setToken(null)
    setNombre('')
  }

  return (
    <AuthContext.Provider value={{ token, nombre, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
