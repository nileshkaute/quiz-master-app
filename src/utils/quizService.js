import { quizzes, getQuizById } from '../data/quizzes'
import storageService from './storageService'

class QuizService {
  getAllQuizzes() {
    // Get custom quizzes from localStorage
    const customQuizzes = storageService.getItem('custom_quizzes') || []
    // Combine default and custom quizzes
    return [...quizzes, ...customQuizzes]
  }

  getQuiz(quizId) {
    // First check default quizzes
    const defaultQuiz = getQuizById(quizId)
    if (defaultQuiz) return defaultQuiz

    // Then check custom quizzes
    const customQuizzes = storageService.getItem('custom_quizzes') || []
    const customQuiz = customQuizzes.find(quiz => quiz.id === quizId)
    
    if (customQuiz) {
      // Ensure custom quiz has correct structure
      return {
        ...customQuiz,
        questions: customQuiz.questions.map((q, index) => ({
          id: q.id || index + 1,
          question: q.question,
          options: q.options,
          correctAnswer: parseInt(q.correctAnswer)
        }))
      }
    }

    return null
  }

  calculateScore(quizId, answers) {
    const quiz = this.getQuiz(quizId)
    if (!quiz) return null

    let correctCount = 0
    let totalQuestions = quiz.questions.length

    quiz.questions.forEach((question, index) => {
      const userAnswer = answers[index]
      const correctAnswer = parseInt(question.correctAnswer)
      
      if (userAnswer === correctAnswer) {
        correctCount++
      }
    })

    const percentage = Math.round((correctCount / totalQuestions) * 100)

    return {
      correctCount,
      totalQuestions,
      percentage,
      passed: percentage >= 60,
    }
  }

  saveProgress(userId, quizId, progress) {
    return storageService.saveQuizProgress(userId, quizId, progress)
  }

  getProgress(userId, quizId) {
    return storageService.getQuizProgress(userId, quizId)
  }

  clearProgress(userId, quizId) {
    return storageService.clearQuizProgress(userId, quizId)
  }

  saveResult(userId, quizId, result) {
    return storageService.saveQuizResult(userId, quizId, result)
  }

  getResults(userId, quizId) {
    return storageService.getQuizResults(userId, quizId)
  }

  getUserStats(userId) {
    const userResults = storageService.getUserResults(userId)
    const quizIds = Object.keys(userResults)

    let totalQuizzes = quizIds.length
    let totalQuestions = 0
    let totalCorrect = 0
    let completedQuizzes = 0

    quizIds.forEach(quizId => {
      const results = userResults[quizId]
      if (results.length > 0) {
        const latestResult = results[results.length - 1]
        totalQuestions += latestResult.totalQuestions
        totalCorrect += latestResult.correctCount
        completedQuizzes++
      }
    })

    const averageScore = totalQuestions > 0 
      ? Math.round((totalCorrect / totalQuestions) * 100) 
      : 0

    return {
      totalQuizzes: completedQuizzes,
      totalQuestions,
      totalCorrect,
      averageScore,
      completedQuizzes,
    }
  }
}

export default new QuizService()