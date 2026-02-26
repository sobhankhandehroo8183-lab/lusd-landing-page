// src/components/home/HeroSection.jsx
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import AnimatedBox from '../common/AnimatedBox'
import ProgressGauge from '../common/ProgressGauge'
import HeroStats from './HeroStats'
import { BsArrowRight } from 'react-icons/bs'

const HeroSection = () => {
  const { t } = useTranslation()

  const currentCoins = 345
  const maxCoins = 1000

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden"
    >
      {/* پس‌زمینه گرادیانت نرم */}
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{
          background: [
            'radial-gradient(circle at 20% 40%, rgba(139,92,246,0.15), transparent 60%)',
            'radial-gradient(circle at 80% 60%, rgba(236,72,153,0.15), transparent 60%)',
            'radial-gradient(circle at 20% 40%, rgba(139,92,246,0.15), transparent 60%)'
          ]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      />

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* سمت چپ */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={textVariants}
              className="text-5xl md:text-6xl font-bold mb-4 leading-tight"
            >
              <span className="bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text">
                {t('hero.welcome')}
              </span>
            </motion.h1>

            <motion.p
              variants={textVariants}
              className="text-xl text-gray-400 mb-8 max-w-xl"
            >
              {t('hero.description')}
            </motion.p>

            <motion.div variants={textVariants} className="mb-8">
              <ProgressGauge
                current={currentCoins}
                max={maxCoins}
                size={180}
              />
              <p className="text-sm text-gray-500 mt-3">
                {currentCoins} coins collected •{' '}
                {maxCoins - currentCoins} remaining
              </p>
            </motion.div>

            <motion.div variants={textVariants}>
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 10px 30px rgba(139,92,246,0.4)'
                }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold text-lg overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span>{t('hero.getStarted')}</span>
                  <BsArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                </span>

                {/* لایه hover */}
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-purple-700 to-pink-700"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* سمت راست */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center lg:justify-end"
          >
            <AnimatedBox coins={currentCoins} />
          </motion.div>
        </div>

        {/* آمار پایین */}
        <HeroStats />
      </div>
    </section>
  )
}

export default HeroSection