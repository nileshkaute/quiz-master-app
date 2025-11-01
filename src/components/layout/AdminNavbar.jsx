import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogOut, Shield, Database, BarChart3 } from 'lucide-react'
import authService from '../../utils/authService'
import Button from '../ui/Button'

const AdminNavbar = () => {
  const navigate = useNavigate()
  const currentUser = authService.getCurrentUser()

  const handleLogout = () => {
    authService.logout()
    navigate('/')
  }

  return (
    <nav className="bg-slate-900 shadow-lg border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Admin Logo */}
          <div className="flex items-center space-x-3">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
              className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center shadow-lg"
            >
              <Shield className="w-6 h-6 text-white" />
            </motion.div>
            <div>
              <span className="text-xl font-bold text-white">
                Admin Panel
              </span>
              <p className="text-xs text-slate-400">Quiz Management System</p>
            </div>
          </div>

          {/* Admin Info */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-4 text-white">
              <div className="flex items-center space-x-2 px-3 py-2 bg-slate-800 rounded-lg">
                <Database className="w-4 h-4 text-red-400" />
                <span className="text-sm font-medium">Administrator</span>
              </div>
            </div>

            <Button
              variant="danger"
              size="sm"
              onClick={handleLogout}
              className="flex items-center space-x-2 bg-red-600 hover:bg-red-700"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default AdminNavbar