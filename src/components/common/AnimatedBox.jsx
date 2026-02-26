// src/components/common/AnimatedBox.jsx
import { motion } from 'framer-motion'
import { useState } from 'react'
import { BsCoin } from 'react-icons/bs'

const AnimatedBox = ({ coins = 0 }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const floatAnimation = {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }

  const glowAnimation = {
    boxShadow: isHovered
      ? '0 0 40px rgba(236,72,153,0.8)'
      : '0 0 20px rgba(139,92,246,0.4)'
  }

  return (
    <motion.div
      className="relative cursor-pointer"
      animate={floatAnimation}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => setIsOpen(prev => !prev)}
      style={{ perspective: 1000 }}
    >
      {/* صندوق */}
      <motion.div
        className="relative w-64 h-64 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl shadow-2xl overflow-hidden"
        animate={glowAnimation}
        transition={{ duration: 0.4 }}
      >
        {/* درب صندوق */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-yellow-400 to-yellow-600"
          animate={{ rotateX: isOpen ? -160 : 0 }}
          transition={{ duration: 0.6 }}
          style={{ transformOrigin: 'top' }}
        >
          {/* قفل */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-yellow-300 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-yellow-700 rounded-full"></div>
          </div>
        </motion.div>

        {/* بدنه */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-purple-800 to-purple-600">
          <div className="absolute left-4 top-1/2 w-2 h-8 bg-yellow-400 rounded-full"></div>
          <div className="absolute right-4 top-1/2 w-2 h-8 bg-yellow-400 rounded-full"></div>
        </div>

        {/* سکه */}
        {isOpen && (
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2"
            initial={{ y: 0, opacity: 1 }}
            animate={{ y: -120, opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <BsCoin className="text-yellow-400 text-5xl" />
          </motion.div>
        )}

        {/* شمارنده سکه */}
        <motion.div
          className="absolute -bottom-4 -right-4 bg-gray-900 rounded-full w-16 h-16 flex items-center justify-center border-4 border-purple-500"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xl font-bold text-white">{coins}</span>
        </motion.div>
      </motion.div>

      {/* متن */}
      <motion.div
        className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-center"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <p className="text-sm text-gray-400">
          {isOpen ? 'Opened!' : 'Click to open'}
        </p>
      </motion.div>
    </motion.div>
  )
}

export default AnimatedBox