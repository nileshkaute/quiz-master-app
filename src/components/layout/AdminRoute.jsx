import { Navigate } from 'react-router-dom'
import authService from '../../utils/authService'

const AdminRoute = ({ children }) => {
  const isAuthenticated = authService.isAuthenticated()
  const isAdmin = authService.isAdmin()

  // If not logged in, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // If logged in but not admin, redirect to dashboard
  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />
  }

  // If admin, allow access
  return children
}

export default AdminRoute