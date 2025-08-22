import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0)
  const [currentText, setCurrentText] = useState('Initializing neural networks...')

  const loadingTexts = [
    'Initializing neural networks...',
    'Calibrating quantum processors...',
    'Establishing AI consciousness...',
    'Loading future knowledge...',
    'Preparing for tomorrow...',
    'System ready...'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 80)

    const textInterval = setInterval(() => {
      setCurrentText(prev => {
        const currentIndex = loadingTexts.indexOf(prev)
        const nextIndex = (currentIndex + 1) % loadingTexts.length
        return loadingTexts[nextIndex]
      })
    }, 600)

    return () => {
      clearInterval(interval)
      clearInterval(textInterval)
    }
  }, [])

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center">
      {/* Simple background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-purple-900 opacity-50"></div>
      
      {/* Main loading content */}
      <div className="relative z-10 text-center">
        {/* Logo/Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <h1 className="text-6xl font-bold text-white mb-4">
            QUANTUM BLOG
          </h1>
          <p className="text-blue-300 text-lg">
            Exploring the future of AI & Technology
          </p>
        </motion.div>

        {/* Loading text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mb-6"
        >
          <p className="text-white text-lg mb-2">
            {currentText}
          </p>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="w-80 mx-auto"
        >
          <div className="bg-gray-700 rounded-full h-2 overflow-hidden border border-blue-400">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <p className="text-blue-300 text-sm mt-2">
            {progress}% Complete
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default LoadingScreen
