// src/components/home/HeroSection.jsx
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import AnimatedBox from '../common/AnimatedBox';
import ProgressGauge from '../common/ProgressGauge';
import GameStage from './GameStage';
import HeroStats from './HeroStats';
import { BsArrowRight } from 'react-icons/bs';

const HeroSection = () => {
  const { t } = useTranslation();
  
  const currentCoins = 345;
  const maxCoins = 1000;

  const scrollToBuySection = () => {
    const buySection = document.getElementById('buy-packages');
    if (buySection) {
      buySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut'
      }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.6,
        type: 'spring',
        stiffness: 200
      }
    },
    hover: {
      scale: 1.05,
      boxShadow: '0 10px 30px rgba(255, 215, 0, 0.4)',
      transition: {
        type: 'spring',
        stiffness: 400
      }
    },
    tap: { scale: 0.95 }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center py-20 overflow-hidden">
      {/* پس‌زمینه گرادیانت متحرک */}
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(255,215,0,0.15) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(255,215,0,0.15) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(255,215,0,0.15) 0%, transparent 50%)',
          ]
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* سمت چپ - متن و گیج */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.2 }
              }
            }}
          >
            <motion.h1 
              variants={textVariants}
              className="text-5xl md:text-6xl font-bold mb-4"
            >
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-transparent bg-clip-text">
                {t('hero.welcome')}
              </span>
            </motion.h1>

            <motion.p 
              variants={textVariants}
              className="text-xl text-gray-400 mb-8"
            >
              {t('hero.description')}
            </motion.p>

            <motion.div variants={textVariants} className="mb-8">
              <ProgressGauge current={currentCoins} max={maxCoins} size={160} />
              <p className="text-sm text-gray-500 mt-2">
                {currentCoins} {t('hero.coinsCollected')} • {maxCoins - currentCoins} {t('hero.remaining')}
              </p>
            </motion.div>

            <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
              <button 
                onClick={scrollToBuySection}
                className="group relative px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl font-semibold text-lg overflow-hidden"
              >
                <span className="relative z-10 flex items-center space-x-2 rtl:space-x-reverse">
                  <span>{t('hero.getStarted')}</span>
                  <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-yellow-600 to-yellow-700"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </button>
            </motion.div>
          </motion.div>

          {/* سمت راست - صندوق و مراحل بازی */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            {/* صندوق */}
            <AnimatedBox coins={currentCoins} maxCoins={maxCoins} />
            
            {/* مراحل بازی زیر صندوق */}
            <GameStage />
          </motion.div>
        </div>

        {/* آمار پایین */}
        <HeroStats />
      </div>
    </section>
  );
};

export default HeroSection;