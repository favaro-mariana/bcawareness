import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function PrivateRoute({ children, adminOnly = false }) {
  const { usuario } = useAuth()
  const location = useLocation()

  if (!usuario) return <Navigate to="/login" state={{ from: location.pathname }} replace />
  if (adminOnly && !usuario.admin) return <Navigate to="/" replace />
  return children
}
