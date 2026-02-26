'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, Star, ArrowRight, Trophy, RotateCcw } from 'lucide-react'
import Link from 'next/link'

interface Question {
  id: number
  type: 'choice' | 'fill'
  question: string
  options?: string[]
  correct: number | string
  explanation: string
  difficulty: number
  coins: number
}

const sampleQuestions: Question[] = [
  {
    id: 1,
    type: 'choice',
    question: '计算：125 × 8 = ?',
    options: ['1000', '800', '1200', '900'],
    correct: 0,
    explanation: '125 × 8 = 1000，这是一个常用的简便计算组合。',
    difficulty: 2,
    coins: 2,
  },
  {
    id: 2,
    type: 'choice',
    question: '一个数除以8，商是12，余数是5，这个数是多少？',
    options: ['96', '101', '91', '100'],
    correct: 1,
    explanation: '被除数 = 商 × 除数 + 余数 = 12 × 8 + 5 = 96 + 5 = 101',
    difficulty: 3,
    coins: 3,
  },
  {
    id: 3,
    type: 'fill',
    question: '计算：25 × 4 × 7 = ______',
    correct: '700',
    explanation: '25 × 4 = 100，100 × 7 = 700',
    difficulty: 2,
    coins: 2,
  },
  {
    id: 4,
    type: 'choice',
    question: '下列哪个算式运用了乘法分配律？',
    options: [
      '25 × 4 × 8 = 25 × (4 × 8)',
      '125 × 8 × 4 = 125 × 4 × 8',
      '(20 + 5) × 4 = 20 × 4 + 5 × 4',
      '36 × 25 = 9 × (4 × 25)',
    ],
    correct: 2,
    explanation: '乘法分配律：(a + b) × c = a × c + b × c',
    difficulty: 3,
    coins: 3,
  },
  {
    id: 5,
    type: 'choice',
    question: '小明有120元，买3本书用去45元，还剩多少元？',
    options: ['85元', '75元', '80元', '70元'],
    correct: 1,
    explanation: '120 - 45 = 75（元）',
    difficulty: 1,
    coins: 1,
  },
]

export default function PracticePage() {
  const [currentQ, setCurrentQ] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [fillAnswer, setFillAnswer] = useState('')
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [score, setScore] = useState(0)
  const [coins, setCoins] = useState(0)
  const [streak, setStreak] = useState(0)
  const [finished, setFinished] = useState(false)
  const [answers, setAnswers] = useState<boolean[]>([])

  const question = sampleQuestions[currentQ]

  const handleSubmit = () => {
    let correct = false
    
    if (question.type === 'choice' && question.options) {
      correct = selectedOption === question.correct
    } else if (question.type === 'fill') {
      correct = fillAnswer.trim() === question.correct
    }
    
    setIsCorrect(correct)
    setShowResult(true)
    setAnswers([...answers, correct])
    
    if (correct) {
      setScore(score + 1)
      setCoins(coins + question.coins)
      setStreak(streak + 1)
    } else {
      setStreak(0)
    }
  }

  const handleNext = () => {
    if (currentQ < sampleQuestions.length - 1) {
      setCurrentQ(currentQ + 1)
      setSelectedOption(null)
      setFillAnswer('')
      setShowResult(false)
    } else {
      setFinished(true)
    }
  }

  const handleRetry = () => {
    setCurrentQ(0)
    setSelectedOption(null)
    setFillAnswer('')
    setShowResult(false)
    setScore(0)
    setCoins(0)
    setStreak(0)
    setFinished(false)
    setAnswers([])
  }

  if (finished) {
    const accuracy = Math.round((score / sampleQuestions.length) * 100)
    const isPerfect = accuracy === 100
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto pt-10"
        >
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
            <div className="text-6xl mb-4">{isPerfect ? '🎉' : accuracy >= 60 ? '👍' : '💪'}</div>
            
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              {isPerfect ? '完美通关！' : accuracy >= 60 ? '做得不错！' : '继续加油！'}
            </h1>
            
            <p className="text-gray-600 mb-6">
              答对 {score}/{sampleQuestions.length} 题，正确率 {accuracy}%
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-yellow-50 rounded-2xl p-4">
                <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-yellow-600">+{coins}</p>
                <p className="text-sm text-gray-600">获得积分</p>
              </div>
              <div className="bg-purple-50 rounded-2xl p-4">
                <Trophy className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-600">{accuracy >= 80 ? 'A' : accuracy >= 60 ? 'B' : 'C'}</p>
                <p className="text-sm text-gray-600">评级</p>
              </div>
            </div>
            
            {isPerfect && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-2xl p-4 mb-6"
              >
                <p className="font-bold">🏆 获得徽章：零失误大师</p>
              </motion.div>
            )}
            
            <div className="flex gap-3">
              <button
                onClick={handleRetry}
                className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                再练一次
              </button>
              <Link href="/" className="flex-1">
                <button className="w-full bg-primary text-white py-3 rounded-full font-bold hover:opacity-90 transition-opacity">
                  返回首页
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-gray-600 hover:text-gray-800">
              ← 返回
            </Link>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-yellow-600">
                <Star className="w-5 h-5 fill-yellow-500" />
                <span className="font-bold">{coins}</span>
              </div>
              <div className="text-sm text-gray-500">
                {currentQ + 1} / {sampleQuestions.length}
              </div>
            </div>
          </div>
          
          <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${((currentQ + 1) / sampleQuestions.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-3xl shadow-xl p-6"
          >
            {streak > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center mb-4"
              >
                <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-bold">
                  🔥 {streak} 连击！
                </span>
              </motion.div>
            )}

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  question.difficulty === 1 ? 'bg-green-100 text-green-600' :
                  question.difficulty === 2 ? 'bg-blue-100 text-blue-600' :
                  question.difficulty === 3 ? 'bg-yellow-100 text-yellow-600' :
                  'bg-red-100 text-red-600'
                }`}>
                  {'⭐'.repeat(question.difficulty)}
                </span>
                <span className="text-gray-400 text-sm">
                  {question.type === 'choice' ? '选择题' : '填空题'}
                </span>
              </div>
              
              <h2 className="text-xl font-bold text-gray-800 leading-relaxed">
                {question.question}
              </h2>
            </div>

            {!showResult ? (
              <div className="space-y-3">
                {question.type === 'choice' && question.options ? (
                  question.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedOption(idx)}
                      className={`w-full p-4 rounded-2xl text-left font-medium transition-all ${
                        selectedOption === idx
                          ? 'bg-primary text-white shadow-lg'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span className="inline-block w-8">{String.fromCharCode(65 + idx)}.</span>
                      {option}
                    </button>
                  ))
                ) : (
                  <input
                    type="text"
                    value={fillAnswer}
                    onChange={(e) => setFillAnswer(e.target.value)}
                    placeholder="请输入答案"
                    className="w-full p-4 rounded-2xl border-2 border-gray-200 focus:border-primary focus:outline-none text-lg text-center"
                  />
                )}
                
                <button
                  onClick={handleSubmit}
                  disabled={question.type === 'choice' ? selectedOption === null || !question.options : !fillAnswer}
                  className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                >
                  提交答案
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className={`p-6 rounded-2xl text-center ${
                  isCorrect ? 'bg-green-50' : 'bg-red-50'
                }`}>
                  <div className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center ${
                    isCorrect ? 'bg-green-500' : 'bg-red-500'
                  }`}>
                    {isCorrect ? (
                      <Check className="w-8 h-8 text-white" />
                    ) : (
                      <X className="w-8 h-8 text-white" />
                    )}
                  </div>
                  
                  <p className={`text-xl font-bold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                    {isCorrect ? '回答正确！' : '回答错误'}
                  </p>
                  
                  {isCorrect && (
                    <p className="text-yellow-600 font-bold mt-2">
                      +{question.coins} ⭐
                    </p>
                  )}
                </div>

                <div className="bg-blue-50 rounded-2xl p-4">
                  <p className="font-bold text-blue-800 mb-2">💡 解析</p>
                  <p className="text-blue-700">{question.explanation}</p>
                </div>

                <button
                  onClick={handleNext}
                  className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  {currentQ < sampleQuestions.length - 1 ? '下一题' : '完成练习'}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
