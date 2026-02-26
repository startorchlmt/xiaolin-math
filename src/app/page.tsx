'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Trophy, Star, User, Target, Flame } from 'lucide-react'
import Link from 'next/link'

// 课程数据
const units = [
  { id: 1, title: '四则运算', lessons: 6, icon: '🔢', color: 'bg-blue-400', unlocked: true },
  { id: 2, title: '观察物体', lessons: 3, icon: '👁️', color: 'bg-purple-400', unlocked: true },
  { id: 3, title: '运算定律', lessons: 5, icon: '⚡', color: 'bg-yellow-400', unlocked: false },
  { id: 4, title: '小数的意义', lessons: 6, icon: '🔢', color: 'bg-green-400', unlocked: false },
  { id: 5, title: '三角形', lessons: 5, icon: '🔺', color: 'bg-red-400', unlocked: false },
  { id: 6, title: '小数加减法', lessons: 4, icon: '➕', color: 'bg-indigo-400', unlocked: false },
  { id: 7, title: '图形的运动', lessons: 3, icon: '🎨', color: 'bg-pink-400', unlocked: false },
  { id: 8, title: '平均数与统计', lessons: 3, icon: '📊', color: 'bg-teal-400', unlocked: false },
  { id: 9, title: '鸡兔同笼', lessons: 2, icon: '🐔', color: 'bg-orange-400', unlocked: false },
]

// 用户数据
const userStats = {
  name: '小林老板',
  level: 2,
  title: '计算新手',
  coins: 120,
  streak: 3,
  badges: ['初次见面', '单元冠军'],
  totalQuestions: 45,
  correctQuestions: 38,
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('map')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* 顶部导航 */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-2xl">
              🎯
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">小林数学</h1>
              <p className="text-sm text-gray-500">快乐学数学</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full">
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              <span className="font-bold text-yellow-700">{userStats.coins}</span>
            </div>
            <div className="flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="font-bold text-orange-700">{userStats.streak}天</span>
            </div>
            <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white font-bold">
              {userStats.name[0]}
            </div>
          </div>
        </div>
      </header>

      {/* 用户信息卡片 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto px-4 py-6"
      >
        <div className="bg-gradient-to-r from-primary to-purple-500 rounded-3xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">
                🏆
              </div>
              <div>
                <p className="text-white/80">欢迎回来</p>
                <h2 className="text-2xl font-bold">{userStats.name}</h2>
                <p className="text-white/90">等级 {userStats.level} · {userStats.title}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white/80">正确率</p>
              <p className="text-3xl font-bold">{Math.round((userStats.correctQuestions / userStats.totalQuestions) * 100)}%</p>
            </div>
          </div>
          
          <div className="mt-4 flex gap-2">
            {userStats.badges.map((badge) => (
              <span key={badge} className="bg-white/20 px-3 py-1 rounded-full text-sm">
                🎖️ {badge}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 每日任务 */}
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="bg-white rounded-2xl shadow-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              今日任务
            </h3>
            <span className="text-sm text-gray-500">2/3 完成</span>
          </div>
          <div className="space-y-2">
            {[
              { task: '完成1个课时学习', done: true, reward: 10 },
              { task: '答对5道练习题', done: true, reward: 10 },
              { task: '复习3道错题', done: false, reward: 10 },
            ].map((item, idx) => (
              <div key={idx} className={`flex items-center justify-between p-3 rounded-xl ${item.done ? 'bg-green-50' : 'bg-gray-50'}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${item.done ? 'bg-green-500 text-white' : 'bg-gray-200'}`}>
                    {item.done ? '✓' : ''}
                  </div>
                  <span className={item.done ? 'text-gray-500 line-through' : 'text-gray-700'}>{item.task}</span>
                </div>
                <span className="text-sm text-yellow-600">+{item.reward}⭐</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 学习地图 */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-primary" />
            学习地图
          </h2>
          <span className="text-sm text-gray-500">已解锁 2/9 单元</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {units.map((unit, idx) => (
            <motion.div
              key={unit.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link href={unit.unlocked ? `/practice` : '#'}>
                <div className={`card relative overflow-hidden ${!unit.unlocked ? 'opacity-60' : 'cursor-pointer hover:scale-105'}`}>
                  <div className={`absolute top-0 right-0 w-24 h-24 ${unit.color} opacity-20 rounded-full -mr-8 -mt-8`} />
                  
                  <div className="relative">
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-4xl">{unit.icon}</span>
                      {!unit.unlocked && <span className="text-2xl">🔒</span>}
                    </div>
                    
                    <h3 className="font-bold text-gray-800 mb-1">单元{unit.id}</h3>
                    <p className="text-gray-600 mb-3">{unit.title}</p>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span>{unit.lessons} 课时</span>
                      {unit.unlocked && <span className="text-green-500 font-medium">可学习</span>}
                    </div>
                    
                    {unit.unlocked && (
                      <div className="mt-3">
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full ${unit.color} w-1/3`} />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">进度 33%</p>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 底部导航 */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-around py-2">
            {[
              { id: 'map', icon: BookOpen, label: '学习' },
              { id: 'practice', icon: Target, label: '练习' },
              { id: 'achievements', icon: Trophy, label: '成就' },
              { id: 'profile', icon: User, label: '我的' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${
                  activeTab === item.id ? 'text-primary bg-primary/10' : 'text-gray-500'
                }`}
              >
                <item.icon className="w-6 h-6" />
                <span className="text-xs">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
      
      <div className="h-20" />
    </div>
  )
}
