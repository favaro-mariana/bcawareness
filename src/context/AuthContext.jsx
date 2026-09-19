import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    const saved = localStorage.getItem('bc_usuario')
    return saved ? JSON.parse(saved) : null
  })

  const login = (user) => {
    setUsuario(user)
    localStorage.setItem('bc_usuario', JSON.stringify(user))
  }

  const logout = () => {
    setUsuario(null)
    localStorage.removeItem('bc_usuario')
  }

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
