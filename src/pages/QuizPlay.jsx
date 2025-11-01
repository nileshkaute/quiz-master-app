import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ArrowLeft, 
  ArrowRight, 
  Clock, 
  CheckCircle,
  Circle,
  AlertCircle
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import quizService from '../utils/quizService'
import authService from '../utils/authService'

const QuizPlay = () => {
  const { quizId } = useParams()
  const navigate = useNavigate()
  const currentUser = authService.getCurrentUser()
  
  const quiz = quizService.getQuiz(quizId)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(0)
  const [showWarning, setShowWarning] = useState(false)

  useEffect(() => {
    if (!quiz) {
      console.error('Quiz not found for ID:', quizId)
      navigate('/quizzes')
      return
    }

    console.log('Loaded quiz:', quiz)
    console.log('Quiz questions:', quiz.questions)

    // Load saved progress
    const savedProgress = quizService.getProgress(currentUser.id, quizId)
    if (savedProgress) {
      console.log('Found saved progress:', savedProgress)
      setCurrentQuestion(savedProgress.currentQuestion || 0)
      setSelectedAnswers(savedProgress.selectedAnswers || {})
      setTimeLeft(savedProgress.timeLeft || quiz.duration * 60)
    } else {
      console.log('No saved progress, starting fresh')
      setTimeLeft(quiz.duration * 60)
    }
  }, [quizId, currentUser.id, navigate, quiz])

  useEffect(() => {
    if (timeLeft <= 0) return

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSubmit()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft])

  // Auto-save progress
  useEffect(() => {
    if (quiz && timeLeft > 0) {
      const saveInterval = setInterval(() => {
        quizService.saveProgress(currentUser.id, quizId, {
          currentQuestion,
          selectedAnswers,
          timeLeft,
        })
      }, 5000) // Save every 5 seconds

      return () => clearInterval(saveInterval)
    }
  }, [currentQuestion, selectedAnswers, timeLeft, currentUser.id, quizId, quiz])

  if (!quiz) {
    return null
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: answerIndex,
    })
  }

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    // Check if all questions are answered
    const unansweredCount = quiz.questions.length - Object.keys(selectedAnswers).length
    
    if (unansweredCount > 0 && !showWarning) {
      setShowWarning(true)
      return
    }

    // Calculate score
    const result = quizService.calculateScore(quizId, selectedAnswers)
    
    // Save result
    quizService.saveResult(currentUser.id, quizId, {
      ...result,
      answers: selectedAnswers,
      timeTaken: (quiz.duration * 60) - timeLeft,
    })

    // Clear progress
    quizService.clearProgress(currentUser.id, quizId)

    // Navigate to results
    navigate(`/results/${quizId}`)
  }

  const currentQ = quiz.questions[currentQuestion]
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100
  const answeredCount = Object.keys(selectedAnswers).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Progress */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
                {quiz.title}
              </h1>
              <p className="text-slate-600">
                Question {currentQuestion + 1} of {quiz.questions.length}
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200">
                <Clock className={`w-5 h-5 ${timeLeft < 60 ? 'text-red-600' : 'text-primary-600'}`} />
                <span className={`font-semibold ${timeLeft < 60 ? 'text-red-600' : 'text-slate-900'}`}>
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
              className="h-full bg-gradient-to-r from-primary-500 to-primary-700"
            />
          </div>
          <div className="flex justify-between text-sm text-slate-600 mt-2">
            <span>{answeredCount} answered</span>
            <span>{quiz.questions.length - answeredCount} remaining</span>
          </div>
        </motion.div>

        {/* Warning Modal */}
        <AnimatePresence>
          {showWarning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowWarning(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-xl p-6 max-w-md w-full shadow-2xl"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <AlertCircle className="w-8 h-8 text-yellow-600" />
                  <h3 className="text-xl font-bold text-slate-900">
                    Incomplete Quiz
                  </h3>
                </div>
                <p className="text-slate-600 mb-6">
                  You have {quiz.questions.length - answeredCount} unanswered question(s). 
                  Are you sure you want to submit?
                </p>
                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    onClick={() => setShowWarning(false)}
                    className="flex-1"
                  >
                    Continue Quiz
                  </Button>
                  <Button
                    variant="danger"
                    onClick={handleSubmit}
                    className="flex-1"
                  >
                    Submit Anyway
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-6 sm:p-8 mb-6">
              <div className="mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
                  {currentQ.question}
                </h2>
                <p className="text-sm text-slate-500">Select one answer</p>
              </div>

              <div className="space-y-3">
                {currentQ.options.map((option, index) => {
                  const isSelected = selectedAnswers[currentQuestion] === index
                  
                  return (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handleAnswerSelect(index)}
                      className={`
                        w-full p-4 rounded-lg border-2 text-left
                        transition-all duration-200
                        flex items-center space-x-3
                        ${isSelected 
                          ? 'border-primary-500 bg-primary-50' 
                          : 'border-slate-200 bg-white hover:border-primary-300 hover:bg-slate-50'
                        }
                      `}
                    >
                      {isSelected ? (
                        <CheckCircle className="w-6 h-6 text-primary-600 flex-shrink-0" />
                      ) : (
                        <Circle className="w-6 h-6 text-slate-400 flex-shrink-0" />
                      )}
                      <span className={`flex-1 ${isSelected ? 'text-primary-900 font-semibold' : 'text-slate-700'}`}>
                        {option}
                      </span>
                    </motion.button>
                  )
                })}
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <Card className="p-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="w-full sm:w-auto flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </Button>

            {/* Question Navigator */}
            <div className="flex flex-wrap justify-center gap-2">
              {quiz.questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`
                    w-10 h-10 rounded-lg font-semibold text-sm
                    transition-all duration-200
                    ${currentQuestion === index
                      ? 'bg-primary-600 text-white'
                      : selectedAnswers[index] !== undefined
                      ? 'bg-green-100 text-green-700 border-2 border-green-300'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }
                  `}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            {currentQuestion === quiz.questions.length - 1 ? (
              <Button
                variant="success"
                onClick={handleSubmit}
                className="w-full sm:w-auto flex items-center space-x-2"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Submit Quiz</span>
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                className="w-full sm:w-auto flex items-center space-x-2"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

export default QuizPlay