// Storage service for managing data persistence
const STORAGE_KEYS = {
  USERS: 'quiz_app_users',
  CURRENT_USER: 'quiz_app_current_user',
  QUIZ_PROGRESS: 'quiz_app_progress',
  QUIZ_RESULTS: 'quiz_app_results',
}

class StorageService {
  // Generic storage methods
  setItem(key, value) {
    try {
      const serialized = JSON.stringify(value)
      localStorage.setItem(key, serialized)
      return true
    } catch (error) {
      console.error('Error saving to localStorage:', error)
      return false
    }
  }

  getItem(key) {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error('Error reading from localStorage:', error)
      return null
    }
  }

  removeItem(key) {
    try {
      localStorage.removeItem(key)
      return true
    } catch (error) {
      console.error('Error removing from localStorage:', error)
      return false
    }
  }

  // User management
  saveUser(user) {
    const users = this.getItem(STORAGE_KEYS.USERS) || []
    const existingIndex = users.findIndex(u => u.email === user.email)
    
    if (existingIndex >= 0) {
      users[existingIndex] = { ...users[existingIndex], ...user }
    } else {
      users.push(user)
    }
    
    return this.setItem(STORAGE_KEYS.USERS, users)
  }

  getUsers() {
    return this.getItem(STORAGE_KEYS.USERS) || []
  }

  getUserByEmail(email) {
    const users = this.getUsers()
    return users.find(u => u.email === email)
  }

  setCurrentUser(user) {
    return this.setItem(STORAGE_KEYS.CURRENT_USER, user)
  }

  getCurrentUser() {
    return this.getItem(STORAGE_KEYS.CURRENT_USER)
  }

  clearCurrentUser() {
    return this.removeItem(STORAGE_KEYS.CURRENT_USER)
  }

  // Quiz progress management
  saveQuizProgress(userId, quizId, progress) {
    const allProgress = this.getItem(STORAGE_KEYS.QUIZ_PROGRESS) || {}
    
    if (!allProgress[userId]) {
      allProgress[userId] = {}
    }
    
    allProgress[userId][quizId] = {
      ...progress,
      lastUpdated: new Date().toISOString(),
    }
    
    return this.setItem(STORAGE_KEYS.QUIZ_PROGRESS, allProgress)
  }

  getQuizProgress(userId, quizId) {
    const allProgress = this.getItem(STORAGE_KEYS.QUIZ_PROGRESS) || {}
    return allProgress[userId]?.[quizId] || null
  }

  getUserProgress(userId) {
    const allProgress = this.getItem(STORAGE_KEYS.QUIZ_PROGRESS) || {}
    return allProgress[userId] || {}
  }

  clearQuizProgress(userId, quizId) {
    const allProgress = this.getItem(STORAGE_KEYS.QUIZ_PROGRESS) || {}
    
    if (allProgress[userId]) {
      delete allProgress[userId][quizId]
      return this.setItem(STORAGE_KEYS.QUIZ_PROGRESS, allProgress)
    }
    
    return true
  }

  // Quiz results management
  saveQuizResult(userId, quizId, result) {
    const allResults = this.getItem(STORAGE_KEYS.QUIZ_RESULTS) || {}
    
    if (!allResults[userId]) {
      allResults[userId] = {}
    }
    
    if (!allResults[userId][quizId]) {
      allResults[userId][quizId] = []
    }
    
    allResults[userId][quizId].push({
      ...result,
      completedAt: new Date().toISOString(),
    })
    
    return this.setItem(STORAGE_KEYS.QUIZ_RESULTS, allResults)
  }

  getQuizResults(userId, quizId) {
    const allResults = this.getItem(STORAGE_KEYS.QUIZ_RESULTS) || {}
    return allResults[userId]?.[quizId] || []
  }

  getUserResults(userId) {
    const allResults = this.getItem(STORAGE_KEYS.QUIZ_RESULTS) || {}
    return allResults[userId] || {}
  }

  getLatestResult(userId, quizId) {
    const results = this.getQuizResults(userId, quizId)
    return results.length > 0 ? results[results.length - 1] : null
  }
}

export default new StorageService()