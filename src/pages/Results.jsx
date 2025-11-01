import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Trophy, 
  XCircle, 
  CheckCircle, 
  Home,
  RotateCcw,
  ArrowRight,
  Target,
  Clock,
  Award,
  TrendingUp
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import quizService from '../utils/quizService'
import authService from '../utils/authService'

const Results = () => {
  const { quizId } = useParams()
  const navigate = useNavigate()
  const currentUser = authService.getCurrentUser()
  
  const [quiz, setQuiz] = useState(null)
  const [result, setResult] = useState(null)

  useEffect(() => {
    const quizData = quizService.getQuiz(quizId)
    const latestResult = quizService.getResults(currentUser.id, quizId)
    
    if (!quizData || !latestResult || latestResult.length === 0) {
      navigate('/quizzes')
      return
    }

    setQuiz(quizData)
    setResult(latestResult[latestResult.length - 1])
  }, [quizId, currentUser.id, navigate])

  if (!quiz || !result) {
    return null
  }

  const getPerformanceMessage = () => {
    if (result.percentage >= 90) return { text: 'Outstanding! 🎉', color: 'text-green-600' }
    if (result.percentage >= 75) return { text: 'Great Job! 🌟', color: 'text-blue-600' }
    if (result.percentage >= 60) return { text: 'Good Effort! 👍', color: 'text-yellow-600' }
    return { text: 'Keep Practicing! 💪', color: 'text-orange-600' }
  }

  const performance = getPerformanceMessage()

  const stats = [
    {
      label: 'Score',
      value: `${result.percentage}%`,
      icon: Trophy,
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      label: 'Correct',
      value: result.correctCount,
      icon: CheckCircle,
      color: 'from-green-500 to-green-600',
    },
    {
      label: 'Incorrect',
      value: result.totalQuestions - result.correctCount,
      icon: XCircle,
      color: 'from-red-500 to-red-600',
    },
    {
      label: 'Total',
      value: result.totalQuestions,
      icon: Target,
      color: 'from-blue-500 to-blue-600',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-block mb-4"
          >
            <div className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-br ${
              result.passed ? 'from-green-400 to-green-600' : 'from-orange-400 to-orange-600'
            } flex items-center justify-center shadow-2xl`}>
              {result.passed ? (
                <Trophy className="w-12 h-12 text-white" />
              ) : (
                <Award className="w-12 h-12 text-white" />
              )}
            </div>
          </motion.div>

          <h1 className={`text-4xl sm:text-5xl font-bold mb-2 ${performance.color}`}>
            {performance.text}
          </h1>
          <p className="text-xl text-slate-600">
            You completed: <span className="font-semibold text-slate-900">{quiz.title}</span>
          </p>
        </motion.div>

        {/* Score Circle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mb-8"
        >
          <Card className="p-8">
            <div className="flex flex-col items-center">
              <div className="relative w-48 h-48 mb-6">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="#e2e8f0"
                    strokeWidth="12"
                    fill="none"
                  />
                  <motion.circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke={result.passed ? '#10b981' : '#f59e0b'}
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ strokeDasharray: "0 552" }}
                    animate={{ strokeDasharray: `${(result.percentage / 100) * 552} 552` }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-bold text-slate-900">
                    {result.percentage}%
                  </span>
                  <span className="text-slate-600 text-sm mt-1">Your Score</span>
                </div>
              </div>

              <div className={`px-6 py-3 rounded-full text-lg font-semibold ${
                result.passed 
                  ? 'bg-green-100 text-green-700 border-2 border-green-300' 
                  : 'bg-orange-100 text-orange-700 border-2 border-orange-300'
              }`}>
                {result.passed ? '✓ Passed' : '○ Not Passed'}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} hover className="p-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </Card>
            )
          })}
        </motion.div>

        {/* Detailed Review */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <Card className="p-6 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center space-x-2">
              <TrendingUp className="w-6 h-6 text-primary-600" />
              <span>Question Review</span>
            </h2>

            <div className="space-y-4">
              {quiz.questions.map((question, index) => {
                const userAnswer = result.answers[index]
                const isCorrect = userAnswer === question.correctAnswer
                
                return (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-2 ${
                      isCorrect 
                        ? 'bg-green-50 border-green-200' 
                        : 'bg-red-50 border-red-200'
                    }`}
                  >
                    <div className="flex items-start space-x-3 mb-3">
                      {isCorrect ? (
                        <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                      )}
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900 mb-2">
                          {index + 1}. {question.question}
                        </p>
                        
                        {userAnswer !== undefined ? (
                          <>
                            <p className={`text-sm mb-1 ${
                              isCorrect ? 'text-green-700' : 'text-red-700'
                            }`}>
                              <span className="font-semibold">Your answer:</span> {question.options[userAnswer]}
                            </p>
                            {!isCorrect && (
                              <p className="text-sm text-green-700">
                                <span className="font-semibold">Correct answer:</span> {question.options[question.correctAnswer]}
                              </p>
                            )}
                          </>
                        ) : (
                          <p className="text-sm text-slate-600">
                            <span className="font-semibold">Not answered</span>
                            <br />
                            <span className="text-green-700">Correct answer:</span> {question.options[question.correctAnswer]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <Card className="p-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard">
                <Button variant="outline" size="lg" className="flex items-center space-x-2">
                  <Home className="w-5 h-5" />
                  <span>Dashboard</span>
                </Button>
              </Link>
              
              <Link to={`/quiz/${quizId}`}>
                <Button variant="secondary" size="lg" className="flex items-center space-x-2">
                  <RotateCcw className="w-5 h-5" />
                  <span>Retake Quiz</span>
                </Button>
              </Link>
              
              <Link to="/quizzes">
                <Button size="lg" className="flex items-center space-x-2">
                  <span>More Quizzes</span>
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default Results