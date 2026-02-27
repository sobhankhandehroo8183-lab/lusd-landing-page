// src/components/layout/Header.jsx
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../context/ThemeContext';
import { motion } from 'framer-motion';
import LanguageSwitcher from '../common/LanguageSwitcher';
import WalletConnect from '../wallet/WalletConnect';
import ThemeSwitcher from '../common/ThemeSwitcher';

const Header = () => {
  const { t } = useTranslation(); // اضافه کردن useTranslation
  const { theme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const newSparkles = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 2,
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/40 backdrop-blur-xl border-b border-yellow-400/30'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-24">
          {/* لوگو */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-yellow-600/20 blur-xl group-hover:blur-2xl transition-all" />
            
            <div className="relative flex items-center space-x-2 rtl:space-x-reverse bg-black/30 backdrop-blur-sm px-6 py-3 rounded-2xl border border-yellow-400/30 overflow-hidden">
              {sparkles.map((sparkle) => (
                <motion.div
                  key={sparkle.id}
                  className="absolute bg-white rounded-full"
                  style={{
                    width: sparkle.size,
                    height: sparkle.size,
                    left: `${sparkle.x}%`,
                    top: `${sparkle.y}%`,
                    filter: 'blur(1px)',
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                  }}
                  transition={{
                    duration: 2,
                    delay: sparkle.delay,
                    repeat: Infinity,
                  }}
                />
              ))}

              <svg className="w-8 h-8 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>

              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 text-transparent bg-clip-text">
                {t('header.title') || 'LUSD'}
              </span>

              <motion.div
                className="absolute inset-0 border-2 border-yellow-400/40 rounded-2xl"
                animate={{
                  scale: [1, 1.05, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>

          {/* منوی دسکتاپ */}
          <nav className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {['home', 'collection', 'roadmap', 'faq'].map((item, index) => (
              <motion.a
                key={item}
                href={`#${item}`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className={`transition ${
                  theme === 'dark'
                    ? 'text-gray-300 hover:text-yellow-400'
                    : 'text-gray-600 hover:text-yellow-600'
                }`}
              >
                {t(`header.${item}`)}
              </motion.a>
            ))}
          </nav>

          {/* دکمه‌های راست */}
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <ThemeSwitcher />
            <LanguageSwitcher />
            <WalletConnect />
          </div>
        </div>

        {/* نوار پیشرفت اسکرول */}
        <motion.div
          className="h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-600"
          style={{ scaleX: scrolled ? 1 : 0, transformOrigin: 'left' }}
        />
      </div>
    </motion.header>
  );
};

export default Header;