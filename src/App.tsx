import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import './index.css';

// --- Improved Data: Frontend Trivia ---
const questions = [
  {
    id: 1,
    question: "Which of these is NOT a valid CSS Grid property?",
    options: ["grid-gap", "grid-template-areas", "float-grid"],
    correctAnswer: "float-grid"
  },
  {
    id: 2,
    question: "In React, what is the correct hook for managing state?",
    options: ["useEffect", "useState", "useContext"],
    correctAnswer: "useState"
  },
  {
    id: 3,
    question: "What does the 'TS' in .tsx stand for?",
    options: ["TypeScript", "TextSource", "TypeStyle"],
    correctAnswer: "TypeScript"
  },
  {
    id: 4,
    question: "Which HTML tag is used for the largest heading?",
    options: ["<head>", "<h1>", "<h6>"],
    correctAnswer: "<h1>"
  },
  {
    id: 5,
    question: "What is the purpose of 'z-index' in CSS?",
    options: ["Text size", "Stacking order", "Opacity"],
    correctAnswer: "Stacking order"
  }
];

// Utility for cleaner classes
function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [direction, setDirection] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
  };

  const handleNext = () => {
    if (selectedOption === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }

    setDirection(1); // Slide direction
    
    if (currentQuestionIndex + 1 < questions.length) {
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedOption(null);
      }, 200); // Small delay for animation
    } else {
      setTimeout(() => setShowResult(true), 200);
    }
  };
  
  const handleRestart = () => {
    setScore(0);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setShowResult(false);
    setDirection(0);
  };

  // --- RESULT SCREEN ---
  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    const isPassing = percentage >= 60;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center font-sans p-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white/90 backdrop-blur-xl rounded-3xl p-12 shadow-2xl w-full max-w-lg text-center border border-white/50"
        >
           <div className="mb-6 text-6xl">
             {isPassing ? '🎉' : '📚'}
           </div>
           
           <h2 className="text-3xl font-bold text-gray-800 mb-2">
             {isPassing ? "Awesome Job!" : "Keep Learning!"}
           </h2>
           <p className="text-gray-500 mb-8">Here is your final result</p>
           
           <div className={cn(
             "text-7xl font-bold mb-10 bg-clip-text text-transparent bg-gradient-to-r",
             isPassing ? "from-green-500 to-emerald-700" : "from-orange-400 to-red-500"
           )}>
             {percentage}%
           </div>

           <button 
             onClick={handleRestart}
             className="w-full bg-gray-900 hover:bg-black text-white py-4 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
           >
             Try Again
           </button>
        </motion.div>
      </div>
    );
  }

  // --- QUIZ SCREEN ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center p-4">
      
      <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-3xl p-8 md:p-12 relative overflow-hidden border border-gray-100">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Frontend Quiz</h1>
            <p className="text-gray-500 text-sm mt-1">Question {currentQuestion.id} of {questions.length}</p>
          </div>
          <div className="bg-indigo-50 text-indigo-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            React & CSS
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3 bg-gray-100 rounded-full mb-10 overflow-hidden">
           <motion.div 
             className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
             initial={{ width: 0 }}
             animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
             transition={{ duration: 0.5 }}
           />
        </div>

        {/* Question Area with Animation */}
        <AnimatePresence mode='wait' custom={direction}>
          <motion.div
            key={currentQuestionIndex}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-8 leading-tight">
              {currentQuestion.question}
            </h2>

            <div className="space-y-4 mb-10">
              {currentQuestion.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleOptionSelect(option)}
                  className={cn(
                    "w-full p-5 rounded-2xl border-2 text-left font-semibold transition-all duration-200 flex justify-between items-center group",
                    selectedOption === option 
                      ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md scale-[1.02]" 
                      : "border-gray-100 bg-white text-gray-600 hover:border-indigo-200 hover:bg-gray-50"
                  )}
                >
                  {option}
                  {selectedOption === option && (
                    <motion.span 
                      initial={{ scale: 0 }} 
                      animate={{ scale: 1 }}
                      className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs"
                    >
                      ✓
                    </motion.span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Footer / Navigation */}
        <div className="flex justify-between items-center pt-6 border-t border-gray-100">
           <span className="text-gray-400 text-sm">Select an answer to continue</span>
           
           <button 
            onClick={handleNext}
            disabled={!selectedOption}
            className={cn(
              "px-8 py-3 rounded-xl font-semibold transition-all flex items-center gap-2",
              selectedOption 
                ? "bg-gray-900 text-white hover:bg-black hover:scale-105 shadow-lg" 
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            )}
          >
            Next Question
            <span>→</span>
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;