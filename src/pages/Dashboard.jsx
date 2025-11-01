import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Trophy, 
  TrendingUp, 
  Clock, 
  Target,
  ArrowRight,
  Award,
  CheckCircle
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import authService from '../utils/authService'
import quizService from '../utils/quizService'
import Footer from '../components/layout/Footer'

const Dashboard = () => {
  const currentUser = authService.getCurrentUser()
  const [stats, setStats] = useState(null)
  const [recentActivity, setRecentActivity] = useState([])

  useEffect(() => {
    if (currentUser) {
      const userStats = quizService.getUserStats(currentUser.id)
      setStats(userStats)

      // Get recent activity
      const allQuizzes = quizService.getAllQuizzes()
      const userProgress = quizService.getProgress(currentUser.id)
      
      // Mock recent activity - in production, this would come from storage
      const activity = allQuizzes.slice(0, 3).map(quiz => ({
        ...quiz,
        status: Math.random() > 0.5 ? 'completed' : 'in-progress',
        score: Math.floor(Math.random() * 100),
      }))
      
      setRecentActivity(activity)
    }
  }, [currentUser])

  const statCards = [
    {
      title: 'Quizzes Completed',
      value: stats?.completedQuizzes || 0,
      icon: CheckCircle,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700',
    },
    {
      title: 'Average Score',
      value: `${stats?.averageScore || 0}%`,
      icon: Trophy,
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50',
      textColor: 'text-yellow-700',
    },
    {
      title: 'Questions Answered',
      value: stats?.totalQuestions || 0,
      icon: Target,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
    },
    {
      title: 'Correct Answers',
      value: stats?.totalCorrect || 0,
      icon: Award,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
            Welcome back, {currentUser?.name}! 👋
          </h1>
          <p className="text-lg text-slate-600">
            Here's an overview of your learning progress
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {statCards.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card hover className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-slate-600 mb-1">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-slate-900">
                    {stat.value}
                  </p>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center space-x-2">
                <BookOpen className="w-6 h-6 text-primary-600" />
                <span>Quick Actions</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link to="/quizzes">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-6 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl text-white cursor-pointer shadow-lg"
                  >
                    <BookOpen className="w-8 h-8 mb-3" />
                    <h3 className="text-xl font-bold mb-2">Browse Quizzes</h3>
                    <p className="text-primary-100 text-sm">
                      Explore our collection of quizzes
                    </p>
                  </motion.div>
                </Link>

                <Link to="/quizzes">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-6 bg-gradient-to-br from-green-500 to-green-700 rounded-xl text-white cursor-pointer shadow-lg"
                  >
                    <TrendingUp className="w-8 h-8 mb-3" />
                    <h3 className="text-xl font-bold mb-2">Continue Learning</h3>
                    <p className="text-green-100 text-sm">
                      Resume your progress
                    </p>
                  </motion.div>
                </Link>
              </div>
            </Card>

            {/* Recent Activity */}
            <Card className="p-6 mt-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center space-x-2">
                <Clock className="w-6 h-6 text-primary-600" />
                <span>Available Quizzes</span>
              </h2>

              <div className="space-y-4">
                {recentActivity.length > 0 ? (
                  recentActivity.map((quiz) => (
                    <div
                      key={quiz.id}
                      className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-900 mb-1">
                          {quiz.title}
                        </h3>
                        <p className="text-sm text-slate-600">
                          {quiz.totalQuestions} questions • {quiz.duration} mins
                        </p>
                      </div>
                      <Link to={`/quiz/${quiz.id}`}>
                        <Button size="sm" className="flex items-center space-x-1">
                          <span>Start</span>
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-600 text-center py-8">
                    No quizzes available. Start by exploring our quiz library!
                  </p>
                )}
              </div>

              <Link to="/quizzes">
                <Button variant="outline" fullWidth className="mt-6">
                  View All Quizzes
                </Button>
              </Link>
            </Card>
          </motion.div>

          {/* Performance Overview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-6 sticky top-24">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-primary-600" />
                <span>Performance</span>
              </h2>

              {stats && stats.completedQuizzes > 0 ? (
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">
                        Overall Progress
                      </span>
                      <span className="text-sm font-bold text-primary-600">
                        {stats.averageScore}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${stats.averageScore}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-primary-500 to-primary-700 rounded-full"
                      />
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-slate-200">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Accuracy Rate</span>
                      <span className="font-semibold text-slate-900">
                        {stats.totalQuestions > 0 
                          ? Math.round((stats.totalCorrect / stats.totalQuestions) * 100) 
                          : 0}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Total Questions</span>
                      <span className="font-semibold text-slate-900">
                        {stats.totalQuestions}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Correct Answers</span>
                      <span className="font-semibold text-green-600">
                        {stats.totalCorrect}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <div className="p-4 bg-gradient-to-br from-primary-50 to-blue-50 rounded-lg">
                      <p className="text-sm font-semibold text-primary-900 mb-1">
                        Keep it up! 🎉
                      </p>
                      <p className="text-xs text-primary-700">
                        You're making great progress. Complete more quizzes to improve your score!
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Trophy className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                  <p className="text-slate-600 mb-4">
                    No data yet. Start taking quizzes to see your performance!
                  </p>
                  <Link to="/quizzes">
                    <Button size="sm">Start Your First Quiz</Button>
                  </Link>
                </div>
              )}
            </Card>
          </motion.div>
        </div>
      </div>
      <Footer/>
    </div>
  )
}

export default Dashboard