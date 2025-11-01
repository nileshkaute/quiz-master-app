export const quizzes = [
  {
    id: 'js-basics',
    title: 'JavaScript Basics',
    description: 'Test your knowledge of JavaScript fundamentals',
    category: 'Programming',
    difficulty: 'Beginner',
    duration: 15,
    totalQuestions: 10,
    questions: [
      {
        id: 1,
        question: 'What is the correct way to declare a variable in JavaScript?',
        options: ['var myVar = 5', 'variable myVar = 5', 'v myVar = 5', 'int myVar = 5'],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: 'Which operator is used for strict equality comparison?',
        options: ['==', '===', '=', '!='],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: 'What does "DOM" stand for?',
        options: ['Document Object Model', 'Data Object Model', 'Digital Objective Method', 'Document Oriented Model'],
        correctAnswer: 0,
      },
      {
        id: 4,
        question: 'Which method is used to add an element at the end of an array?',
        options: ['push()', 'pop()', 'shift()', 'unshift()'],
        correctAnswer: 0,
      },
      {
        id: 5,
        question: 'What is the output of: typeof null?',
        options: ['null', 'undefined', 'object', 'number'],
        correctAnswer: 2,
      },
      {
        id: 6,
        question: 'Which keyword is used to create a constant in JavaScript?',
        options: ['const', 'constant', 'let', 'var'],
        correctAnswer: 0,
      },
      {
        id: 7,
        question: 'What is a closure in JavaScript?',
        options: [
          'A function with access to its outer scope',
          'A way to close the browser',
          'A method to end a loop',
          'A CSS property'
        ],
        correctAnswer: 0,
      },
      {
        id: 8,
        question: 'Which method converts JSON to a JavaScript object?',
        options: ['JSON.parse()', 'JSON.stringify()', 'JSON.convert()', 'JSON.toObject()'],
        correctAnswer: 0,
      },
      {
        id: 9,
        question: 'What is the purpose of the "use strict" directive?',
        options: [
          'Enable strict mode for safer coding',
          'Make code run faster',
          'Prevent errors',
          'Enable ES6 features'
        ],
        correctAnswer: 0,
      },
      {
        id: 10,
        question: 'Which array method creates a new array with transformed elements?',
        options: ['map()', 'filter()', 'forEach()', 'reduce()'],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: 'react-fundamentals',
    title: 'React Fundamentals',
    description: 'Master the core concepts of React',
    category: 'Framework',
    difficulty: 'Intermediate',
    duration: 20,
    totalQuestions: 12,
    questions: [
      {
        id: 1,
        question: 'What is JSX?',
        options: [
          'JavaScript XML syntax extension',
          'A new programming language',
          'A CSS preprocessor',
          'A database query language'
        ],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: 'Which hook is used for side effects in React?',
        options: ['useEffect', 'useState', 'useContext', 'useMemo'],
        correctAnswer: 0,
      },
      {
        id: 3,
        question: 'What is the virtual DOM?',
        options: [
          'A lightweight copy of the actual DOM',
          'A new web browser',
          'A CSS framework',
          'A JavaScript library'
        ],
        correctAnswer: 0,
      },
      {
        id: 4,
        question: 'How do you pass data from parent to child component?',
        options: ['Props', 'State', 'Context', 'Redux'],
        correctAnswer: 0,
      },
      {
        id: 5,
        question: 'What is the purpose of keys in React lists?',
        options: [
          'Help React identify which items changed',
          'Style the elements',
          'Add security',
          'Store data'
        ],
        correctAnswer: 0,
      },
      {
        id: 6,
        question: 'Which hook is used to manage component state?',
        options: ['useState', 'useEffect', 'useRef', 'useCallback'],
        correctAnswer: 0,
      },
      {
        id: 7,
        question: 'What is prop drilling?',
        options: [
          'Passing props through multiple levels',
          'A debugging technique',
          'A performance optimization',
          'A styling method'
        ],
        correctAnswer: 0,
      },
      {
        id: 8,
        question: 'What is the purpose of useCallback?',
        options: [
          'Memoize callback functions',
          'Call functions automatically',
          'Handle errors',
          'Manage component lifecycle'
        ],
        correctAnswer: 0,
      },
      {
        id: 9,
        question: 'What does React.memo do?',
        options: [
          'Prevents unnecessary re-renders',
          'Stores component data',
          'Creates memoized values',
          'Optimizes images'
        ],
        correctAnswer: 0,
      },
      {
        id: 10,
        question: 'What is the Context API used for?',
        options: [
          'Global state management',
          'Routing',
          'Styling',
          'API calls'
        ],
        correctAnswer: 0,
      },
      {
        id: 11,
        question: 'What is a controlled component?',
        options: [
          'Component whose value is controlled by React state',
          'Component with restricted access',
          'Component that controls other components',
          'Component without props'
        ],
        correctAnswer: 0,
      },
      {
        id: 12,
        question: 'What is the purpose of useRef?',
        options: [
          'Access DOM elements directly',
          'Manage state',
          'Handle side effects',
          'Create context'
        ],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: 'web-dev-trivia',
    title: 'Web Development Trivia',
    description: 'General knowledge about web development',
    category: 'General',
    difficulty: 'Beginner',
    duration: 10,
    totalQuestions: 8,
    questions: [
      {
        id: 1,
        question: 'What does HTML stand for?',
        options: [
          'HyperText Markup Language',
          'High Tech Modern Language',
          'Home Tool Markup Language',
          'Hyperlink and Text Markup Language'
        ],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: 'Which language is primarily used for styling web pages?',
        options: ['CSS', 'JavaScript', 'Python', 'HTML'],
        correctAnswer: 0,
      },
      {
        id: 3,
        question: 'What is the latest version of HTML?',
        options: ['HTML5', 'HTML4', 'HTML6', 'XHTML'],
        correctAnswer: 0,
      },
      {
        id: 4,
        question: 'Which protocol is used for secure web communication?',
        options: ['HTTPS', 'HTTP', 'FTP', 'SMTP'],
        correctAnswer: 0,
      },
      {
        id: 5,
        question: 'What does API stand for?',
        options: [
          'Application Programming Interface',
          'Advanced Programming Interface',
          'Application Process Integration',
          'Automated Programming Interface'
        ],
        correctAnswer: 0,
      },
      {
        id: 6,
        question: 'Which company developed JavaScript?',
        options: ['Netscape', 'Microsoft', 'Google', 'Apple'],
        correctAnswer: 0,
      },
      {
        id: 7,
        question: 'What is responsive design?',
        options: [
          'Design that adapts to different screen sizes',
          'Fast loading websites',
          'Interactive animations',
          'Server-side rendering'
        ],
        correctAnswer: 0,
      },
      {
        id: 8,
        question: 'What does SEO stand for?',
        options: [
          'Search Engine Optimization',
          'Social Engine Optimization',
          'Site Enhancement Option',
          'Secure Email Operation'
        ],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: 'css-advanced',
    title: 'Advanced CSS',
    description: 'Deep dive into modern CSS techniques',
    category: 'Design',
    difficulty: 'Advanced',
    duration: 25,
    totalQuestions: 10,
    questions: [
      {
        id: 1,
        question: 'What is CSS Grid?',
        options: [
          'A two-dimensional layout system',
          'A one-dimensional layout system',
          'A JavaScript framework',
          'A CSS preprocessor'
        ],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: 'What does "rem" unit stand for?',
        options: ['Root em', 'Relative em', 'Responsive em', 'Random em'],
        correctAnswer: 0,
      },
      {
        id: 3,
        question: 'What is the purpose of CSS variables?',
        options: [
          'Store reusable values',
          'Create animations',
          'Define breakpoints',
          'Import stylesheets'
        ],
        correctAnswer: 0,
      },
      {
        id: 4,
        question: 'What is Flexbox primarily used for?',
        options: [
          'One-dimensional layouts',
          'Two-dimensional layouts',
          'Animations',
          'Typography'
        ],
        correctAnswer: 0,
      },
      {
        id: 5,
        question: 'What does the "z-index" property control?',
        options: ['Stacking order', 'Font size', 'Color', 'Width'],
        correctAnswer: 0,
      },
      {
        id: 6,
        question: 'What is a CSS pseudo-class?',
        options: [
          'A keyword added to selector for special state',
          'A type of CSS variable',
          'A layout method',
          'A color format'
        ],
        correctAnswer: 0,
      },
      {
        id: 7,
        question: 'What is the "clamp()" function used for?',
        options: [
          'Responsive font sizing with min and max',
          'Creating animations',
          'Centering elements',
          'Color manipulation'
        ],
        correctAnswer: 0,
      },
      {
        id: 8,
        question: 'What is CSS specificity?',
        options: [
          'How browsers determine which CSS rule applies',
          'CSS file size',
          'Animation speed',
          'Color accuracy'
        ],
        correctAnswer: 0,
      },
      {
        id: 9,
        question: 'What is the "aspect-ratio" property used for?',
        options: [
          'Maintain element width-to-height ratio',
          'Image optimization',
          'Font scaling',
          'Color gradients'
        ],
        correctAnswer: 0,
      },
      {
        id: 10,
        question: 'What are CSS custom properties prefixed with?',
        options: ['--', '@', '#', '%'],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: 'general-knowledge',
    title: 'General Knowledge Quiz',
    description: 'Test your general knowledge across various topics',
    category: 'General',
    difficulty: 'Beginner',
    duration: 12,
    totalQuestions: 10,
    questions: [
      {
        id: 1,
        question: 'What is the capital of France?',
        options: ['Paris', 'London', 'Berlin', 'Madrid'],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: 'Which planet is known as the Red Planet?',
        options: ['Mars', 'Venus', 'Jupiter', 'Saturn'],
        correctAnswer: 0,
      },
      {
        id: 3,
        question: 'Who painted the Mona Lisa?',
        options: ['Leonardo da Vinci', 'Pablo Picasso', 'Vincent van Gogh', 'Michelangelo'],
        correctAnswer: 0,
      },
      {
        id: 4,
        question: 'What is the largest ocean on Earth?',
        options: ['Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'],
        correctAnswer: 0,
      },
      {
        id: 5,
        question: 'How many continents are there?',
        options: ['7', '5', '6', '8'],
        correctAnswer: 0,
      },
      {
        id: 6,
        question: 'What is the smallest country in the world?',
        options: ['Vatican City', 'Monaco', 'San Marino', 'Liechtenstein'],
        correctAnswer: 0,
      },
      {
        id: 7,
        question: 'Which element has the chemical symbol "O"?',
        options: ['Oxygen', 'Gold', 'Silver', 'Iron'],
        correctAnswer: 0,
      },
      {
        id: 8,
        question: 'In which year did World War II end?',
        options: ['1945', '1944', '1946', '1943'],
        correctAnswer: 0,
      },
      {
        id: 9,
        question: 'What is the largest mammal in the world?',
        options: ['Blue Whale', 'Elephant', 'Giraffe', 'Polar Bear'],
        correctAnswer: 0,
      },
      {
        id: 10,
        question: 'How many strings does a standard guitar have?',
        options: ['6', '5', '7', '8'],
        correctAnswer: 0,
      },
    ],
  },
]

export const getQuizById = (id) => {
  return quizzes.find(quiz => quiz.id === id)
}

export const getQuizzesByCategory = (category) => {
  return quizzes.filter(quiz => quiz.category === category)
}

export const getQuizzesByDifficulty = (difficulty) => {
  return quizzes.filter(quiz => quiz.difficulty === difficulty)
}