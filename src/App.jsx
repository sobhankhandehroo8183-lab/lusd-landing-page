// src/App.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './context/ThemeContext';
import { useTranslation } from 'react-i18next';
import Layout from './components/layout/Layout';
import HeroSection from './components/home/HeroSection';
import GameStage from './components/home/GameStage';
import BuyPackages from './components/home/BuyPackages';
import BuyButton from './components/home/BuyButton';
import PaymentHistory from './components/home/PaymentHistory';
import ActiveParticipants from './components/home/ActiveParticipants';
import { useEffect, useState } from 'react';

function App() {
  const { theme } = useTheme();
  const { i18n } = useTranslation();
  const [loading, setLoading] = useState(true);

  // تنظیم جهت صفحه بر اساس زبان
  useEffect(() => {
    const savedLang = localStorage.getItem('i18nextLng') || 'fa';
    const dir = savedLang === 'fa' || savedLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = savedLang;
    document.body.className = savedLang;
  }, [i18n.language]);

  // لودینگ اولیه
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // افکت تغییر تم
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--transition-duration', '0.5s');
  }, [theme]);

  // ذرات پس‌زمینه (با سایز کمتر)
  const particles = [...Array(30)].map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: 8 + Math.random() * 10,
    delay: Math.random() * 5,
  }));

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <motion.div
          key="loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{
            background: theme === 'dark' 
              ? 'linear-gradient(135deg, #1a1f35 0%, #0a0f1e 100%)'
              : 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
          }}
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="text-7xl filter drop-shadow-2xl"
          >
            {theme === 'dark' ? '🌙' : '☀️'}
          </motion.div>
          
          {/* متن لودینگ */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-white/80 text-lg font-medium"
          >
            {i18n.language === 'fa' ? 'در حال بارگذاری...' : 
             i18n.language === 'ar' ? 'جاري التحميل...' :
             i18n.language === 'zh' ? '加载中...' : 'Loading...'}
          </motion.p>
        </motion.div>
      ) : (
        <motion.div
          key="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Layout>
            <HeroSection />
            <GameStage />
            <BuyPackages />
            <BuyButton />
            <PaymentHistory />
            <ActiveParticipants />
          </Layout>

          {/* دکمه بازگشت به بالا - با طراحی جدید */}
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 backdrop-blur-xl border-2 border-yellow-400/40 flex items-center justify-center z-50 group overflow-hidden"
            style={{
              boxShadow: '0 10px 25px rgba(0,0,0,0.3), 0 0 30px rgba(255,215,0,0.3)',
            }}
          >
            {/* افکت شیشه‌ای */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent" />
            
            {/* آیکون */}
            <span className="relative z-10 text-2xl text-yellow-400 transform transition-transform group-hover:-translate-y-1">
              ↑
            </span>
            
            {/* حلقه نورانی */}
            <motion.div
              className="absolute inset-0 border-2 border-yellow-400/60 rounded-2xl"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.button>

          {/* افکت پارتیکل - ساده‌تر */}
          <div className="fixed inset-0 pointer-events-none z-0">
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute w-1 h-1 rounded-full"
                style={{
                  background: theme === 'dark' 
                    ? 'rgba(255, 215, 0, 0.2)'
                    : 'rgba(255, 215, 0, 0.3)',
                  left: `${particle.left}%`,
                  top: `${particle.top}%`,
                  filter: 'blur(1px)',
                }}
                animate={{
                  y: [0, -20, 0],
                  x: [0, 10, 0],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: particle.duration,
                  delay: particle.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;