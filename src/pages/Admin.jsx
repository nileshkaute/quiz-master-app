import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Trash2, Edit, Save, X, Database, TrendingUp, Users, BookOpen } from 'lucide-react'
import AdminNavbar from '../components/layout/AdminNavbar'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import storageService from '../utils/storageService'
import { quizzes as defaultQuizzes } from '../data/quizzes'

const Admin = () => {
  const [customQuizzes, setCustomQuizzes] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingQuiz, setEditingQuiz] = useState(null)
  
  const [quizData, setQuizData] = useState({
    title: '',
    description: '',
    category: '',
    difficulty: 'Beginner',
    duration: 15,
    questions: [
      { question: '', options: ['', '', '', ''], correctAnswer: 0 }
    ]
  })

  useEffect(() => {
    loadCustomQuizzes()
  }, [])

  const loadCustomQuizzes = () => {
    const saved = storageService.getItem('custom_quizzes') || []
    setCustomQuizzes(saved)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setQuizData({ ...quizData, [name]: value })
  }

  const handleQuestionChange = (index, field, value) => {
    const newQuestions = [...quizData.questions]
    newQuestions[index][field] = value
    setQuizData({ ...quizData, questions: newQuestions })
  }

  const handleOptionChange = (qIndex, oIndex, value) => {
    const newQuestions = [...quizData.questions]
    newQuestions[qIndex].options[oIndex] = value
    setQuizData({ ...quizData, questions: newQuestions })
  }

  const addQuestion = () => {
    setQuizData({
      ...quizData,
      questions: [
        ...quizData.questions,
        { question: '', options: ['', '', '', ''], correctAnswer: 0 }
      ]
    })
  }

  const removeQuestion = (index) => {
    if (quizData.questions.length > 1) {
      const newQuestions = quizData.questions.filter((_, i) => i !== index)
      setQuizData({ ...quizData, questions: newQuestions })
    }
  }

  const saveQuiz = () => {
    if (!quizData.title || !quizData.description || !quizData.category) {
      alert('Please fill in all required fields')
      return
    }

    const hasEmptyQuestions = quizData.questions.some(q => 
      !q.question || q.options.some(o => !o)
    )

    if (hasEmptyQuestions) {
      alert('Please fill in all questions and options')
      return
    }

    const newQuiz = {
      id: editingQuiz ? editingQuiz.id : `custom-${Date.now()}`,
      title: quizData.title,
      description: quizData.description,
      category: quizData.category,
      difficulty: quizData.difficulty,
      duration: parseInt(quizData.duration),
      totalQuestions: quizData.questions.length,
      questions: quizData.questions.map((q, index) => ({
        id: index + 1,
        question: q.question,
        options: [...q.options], // Ensure it's a new array
        correctAnswer: parseInt(q.correctAnswer)
      })),
      isCustom: true
    }

    // Debug: Log the quiz structure
    console.log('Saving quiz:', newQuiz)

    let updatedQuizzes
    if (editingQuiz) {
      updatedQuizzes = customQuizzes.map(q => 
        q.id === editingQuiz.id ? newQuiz : q
      )
    } else {
      updatedQuizzes = [...customQuizzes, newQuiz]
    }

    storageService.setItem('custom_quizzes', updatedQuizzes)
    setCustomQuizzes(updatedQuizzes)
    resetForm()
    
    // Verify it was saved
    const saved = storageService.getItem('custom_quizzes')
    console.log('Verified saved quizzes:', saved)
    
    alert('Quiz saved successfully! Quiz ID: ' + newQuiz.id)
  }

  const deleteQuiz = (quizId) => {
    if (confirm('Are you sure you want to delete this quiz?')) {
      const updated = customQuizzes.filter(q => q.id !== quizId)
      storageService.setItem('custom_quizzes', updated)
      setCustomQuizzes(updated)
    }
  }

  const editQuiz = (quiz) => {
    setEditingQuiz(quiz)
    setQuizData({
      title: quiz.title,
      description: quiz.description,
      category: quiz.category,
      difficulty: quiz.difficulty,
      duration: quiz.duration,
      questions: quiz.questions.map(q => ({
        question: q.question,
        options: [...q.options],
        correctAnswer: q.correctAnswer
      }))
    })
    setShowForm(true)
  }

  const resetForm = () => {
    setShowForm(false)
    setEditingQuiz(null)
    setQuizData({
      title: '',
      description: '',
      category: '',
      difficulty: 'Beginner',
      duration: 15,
      questions: [
        { question: '', options: ['', '', '', ''], correctAnswer: 0 }
      ]
    })
  }

  // Stats
  const totalQuizzes = defaultQuizzes.length + customQuizzes.length
  const totalCustom = customQuizzes.length
  const totalDefault = defaultQuizzes.length

  return (
    <div className="min-h-screen bg-slate-900">
      <AdminNavbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Admin Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            Quiz Management Dashboard
          </h1>
          <p className="text-slate-400">Create, edit, and manage all quizzes</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-blue-600 to-blue-800 border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-200 text-sm mb-1">Total Quizzes</p>
                <p className="text-3xl font-bold text-white">{totalQuizzes}</p>
              </div>
              <Database className="w-12 h-12 text-blue-300 opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-600 to-green-800 border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-200 text-sm mb-1">Custom Quizzes</p>
                <p className="text-3xl font-bold text-white">{totalCustom}</p>
              </div>
              <BookOpen className="w-12 h-12 text-green-300 opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-purple-600 to-purple-800 border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-200 text-sm mb-1">Default Quizzes</p>
                <p className="text-3xl font-bold text-white">{totalDefault}</p>
              </div>
              <TrendingUp className="w-12 h-12 text-purple-300 opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-orange-600 to-orange-800 border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-200 text-sm mb-1">Total Users</p>
                <p className="text-3xl font-bold text-white">{storageService.getUsers().length}</p>
              </div>
              <Users className="w-12 h-12 text-orange-300 opacity-50" />
            </div>
          </Card>
        </div>

        {/* Action Button */}
        {!showForm && (
          <div className="mb-8">
            <Button 
              onClick={() => setShowForm(true)} 
              size="lg"
              className="flex items-center space-x-2 bg-red-600 hover:bg-red-700"
            >
              <Plus className="w-5 h-5" />
              <span>Create New Quiz</span>
            </Button>
          </div>
        )}

        {/* Quiz Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-8 mb-8 bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 shadow-2xl max-w-5xl mx-auto">
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-700">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-1">
                    {editingQuiz ? 'Edit Quiz' : 'Create New Quiz'}
                  </h2>
                  <p className="text-slate-400 text-sm">Fill in the details below</p>
                </div>
                <button 
                  onClick={resetForm} 
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-all duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Basic Info Section */}
                <div className="bg-slate-700/30 rounded-xl p-6 border border-slate-700/50">
                  <h3 className="text-white font-semibold mb-4 flex items-center">
                    <div className="w-2 h-6 bg-red-500 rounded mr-3"></div>
                    Basic Information
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="group">
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Quiz Title
                      </label>
                      <input
                        name="title"
                        value={quizData.title}
                        onChange={handleInputChange}
                        placeholder="e.g., JavaScript Advanced"
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent placeholder:text-slate-500 transition-all duration-200 hover:border-slate-500"
                      />
                    </div>
                    
                    <div className="group">
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Category
                      </label>
                      <input
                        name="category"
                        value={quizData.category}
                        onChange={handleInputChange}
                        placeholder="e.g., Programming"
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent placeholder:text-slate-500 transition-all duration-200 hover:border-slate-500"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={quizData.description}
                      onChange={handleInputChange}
                      placeholder="Brief description of the quiz"
                      rows="2"
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent placeholder:text-slate-500 transition-all duration-200 hover:border-slate-500 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Difficulty Level
                      </label>
                      <select
                        name="difficulty"
                        value={quizData.difficulty}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-200 hover:border-slate-500 cursor-pointer"
                      >
                        <option value="Beginner">🟢 Beginner</option>
                        <option value="Intermediate">🟡 Intermediate</option>
                        <option value="Advanced">🔴 Advanced</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Duration (minutes)
                      </label>
                      <input
                        name="duration"
                        type="number"
                        value={quizData.duration}
                        onChange={handleInputChange}
                        min="1"
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-200 hover:border-slate-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Questions Section */}
                <div className="bg-slate-700/30 rounded-xl p-6 border border-slate-700/50">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-white font-semibold flex items-center">
                      <div className="w-2 h-6 bg-red-500 rounded mr-3"></div>
                      Questions
                      <span className="ml-3 px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-xs">
                        {quizData.questions.length} total
                      </span>
                    </h3>
                  </div>
                  
                  <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {quizData.questions.map((question, qIndex) => (
                      <motion.div
                        key={qIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: qIndex * 0.05 }}
                      >
                        <div className="p-5 bg-slate-800/50 border border-slate-600/50 rounded-lg hover:border-red-500/50 transition-all duration-200 group">
                          <div className="flex justify-between items-center mb-3">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white font-bold text-sm">
                                {qIndex + 1}
                              </div>
                              <span className="text-slate-400 text-sm">Question</span>
                            </div>
                            {quizData.questions.length > 1 && (
                              <button
                                onClick={() => removeQuestion(qIndex)}
                                className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 hover:bg-red-900/20 p-2 rounded-lg transition-all duration-200"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>

                          <textarea
                            value={question.question}
                            onChange={(e) => handleQuestionChange(qIndex, 'question', e.target.value)}
                            placeholder="Enter your question here..."
                            rows="2"
                            className="w-full px-4 py-2 mb-3 bg-slate-700 border border-slate-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 placeholder:text-slate-400 text-sm resize-none transition-all duration-200"
                          />

                          <div className="space-y-2">
                            <p className="text-xs text-slate-400 mb-2">Select the correct answer:</p>
                            {question.options.map((option, oIndex) => (
                              <div 
                                key={oIndex} 
                                className={`flex items-center space-x-2 p-2 rounded-lg transition-all duration-200 ${
                                  question.correctAnswer === oIndex 
                                    ? 'bg-green-900/20 border border-green-600/30' 
                                    : 'bg-slate-700/30 hover:bg-slate-700/50'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`correct-${qIndex}`}
                                  checked={question.correctAnswer === oIndex}
                                  onChange={() => handleQuestionChange(qIndex, 'correctAnswer', oIndex)}
                                  className="w-4 h-4 text-red-600 flex-shrink-0 cursor-pointer"
                                />
                                <input
                                  type="text"
                                  value={option}
                                  onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                                  placeholder={`Option ${oIndex + 1}`}
                                  className="flex-1 px-3 py-2 bg-slate-700 border border-slate-600 text-white rounded text-sm focus:outline-none focus:ring-2 focus:ring-red-500 placeholder:text-slate-400 transition-all duration-200"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <button
                    onClick={addQuestion}
                    className="w-full mt-4 flex items-center justify-center space-x-2 px-4 py-3 border-2 border-dashed border-slate-600 text-slate-300 rounded-lg hover:border-red-500 hover:text-white hover:bg-slate-700/50 transition-all duration-200"
                  >
                    <Plus className="w-5 h-5" />
                    <span>Add Another Question</span>
                  </button>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 pt-2">
                  <button
                    onClick={saveQuiz}
                    className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-xl font-medium"
                  >
                    <Save className="w-5 h-5" />
                    <span>{editingQuiz ? 'Update Quiz' : 'Save Quiz'}</span>
                  </button>
                  <button
                    onClick={resetForm}
                    className="px-6 py-3 border-2 border-slate-600 text-slate-300 rounded-lg hover:bg-slate-700 hover:text-white hover:border-slate-500 transition-all duration-200 font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        <style jsx>{`
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(51, 65, 85, 0.3);
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(239, 68, 68, 0.5);
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(239, 68, 68, 0.7);
          }
        `}</style>

        {/* Quiz List */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Custom Quizzes ({customQuizzes.length})
          </h2>

          {customQuizzes.length === 0 ? (
            <Card className="p-12 text-center bg-slate-800 border-slate-700">
              <Database className="w-16 h-16 mx-auto text-slate-600 mb-4" />
              <p className="text-slate-400">No custom quizzes yet. Create your first one!</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {customQuizzes.map((quiz) => (
                <Card key={quiz.id} hover className="p-6 bg-slate-800 border-slate-700">
                  <h3 className="text-xl font-bold text-white mb-2">{quiz.title}</h3>
                  <p className="text-slate-400 text-sm mb-4">{quiz.description}</p>
                  
                  <div className="flex items-center flex-wrap gap-2 text-sm text-slate-400 mb-4">
                    <span className="px-3 py-1 bg-red-900/30 text-red-400 rounded-full font-medium border border-red-800">
                      {quiz.category}
                    </span>
                    <span className="px-3 py-1 bg-slate-700 rounded-full">
                      {quiz.totalQuestions} Q
                    </span>
                    <span className="px-3 py-1 bg-slate-700 rounded-full">
                      {quiz.duration}m
                    </span>
                  </div>

                  <div className="flex space-x-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => editQuiz(quiz)}
                      className="flex-1 flex items-center justify-center space-x-2 border-slate-600 text-slate-300 hover:bg-slate-700"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Edit</span>
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => deleteQuiz(quiz.id)}
                      className="flex-1 flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Delete</span>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* System Info */}
        <Card className="p-6 mt-8 bg-slate-800 border-slate-700">
          <h3 className="text-lg font-bold text-white mb-3 flex items-center space-x-2">
            <Database className="w-5 h-5 text-red-400" />
            <span>System Information</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-slate-400 mb-1">Default Quizzes (Code)</p>
              <p className="text-white font-semibold">{defaultQuizzes.length} quizzes</p>
              <p className="text-slate-500 text-xs mt-1">Edit in: src/data/quizzes.js</p>
            </div>
            <div>
              <p className="text-slate-400 mb-1">Custom Quizzes (Storage)</p>
              <p className="text-white font-semibold">{customQuizzes.length} quizzes</p>
              <p className="text-slate-500 text-xs mt-1">Stored in: localStorage</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Admin