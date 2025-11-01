import storageService from './storageService'

class AuthService {
  register(userData) {
    const { email, password, name } = userData

    // Validate input
    if (!email || !password || !name) {
      return { success: false, error: 'All fields are required' }
    }

    // Check if user already exists
    const existingUser = storageService.getUserByEmail(email)
    if (existingUser) {
      return { success: false, error: 'User already exists' }
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In production, this should be hashed
      createdAt: new Date().toISOString(),
    }

    // Save user
    storageService.saveUser(newUser)

    // Auto login after registration
    const { password: _, ...userWithoutPassword } = newUser
    storageService.setCurrentUser(userWithoutPassword)

    return { success: true, user: userWithoutPassword }
  }

  login(credentials) {
    const { email, password } = credentials

    // Validate input
    if (!email || !password) {
      return { success: false, error: 'Email and password are required' }
    }

    // Check for admin credentials (admin@admin.com / 123)
    if (email === 'admin@admin.com' && password === '123') {
      const adminUser = {
        id: 'admin',
        name: 'Administrator',
        email: 'admin@admin.com',
        isAdmin: true,
        createdAt: new Date().toISOString(),
      }
      storageService.setCurrentUser(adminUser)
      return { success: true, user: adminUser, isAdmin: true }
    }

    // Find regular user
    const user = storageService.getUserByEmail(email)
    
    if (!user) {
      return { success: false, error: 'Invalid email or password' }
    }

    // Check password
    if (user.password !== password) {
      return { success: false, error: 'Invalid email or password' }
    }

    // Set current user (without password)
    const { password: _, ...userWithoutPassword } = user
    storageService.setCurrentUser(userWithoutPassword)

    return { success: true, user: userWithoutPassword }
  }

  logout() {
    storageService.clearCurrentUser()
    return { success: true }
  }

  getCurrentUser() {
    return storageService.getCurrentUser()
  }

  isAuthenticated() {
    return !!this.getCurrentUser()
  }

  isAdmin() {
    const currentUser = this.getCurrentUser()
    return currentUser && currentUser.isAdmin === true
  }

  updateUserProfile(updates) {
    const currentUser = this.getCurrentUser()
    
    if (!currentUser) {
      return { success: false, error: 'No user logged in' }
    }

    const user = storageService.getUserByEmail(currentUser.email)
    const updatedUser = { ...user, ...updates }
    
    storageService.saveUser(updatedUser)
    
    const { password: _, ...userWithoutPassword } = updatedUser
    storageService.setCurrentUser(userWithoutPassword)

    return { success: true, user: userWithoutPassword }
  }
}

export default new AuthService()