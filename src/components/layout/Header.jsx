import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import LanguageSwitcher from '../common/LanguageSwitcher';
import WalletConnect from '../wallet/WalletConnect';
import ThemeSwitcher from '../common/ThemeSwitcher';

const Header = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

  // آیتم‌های منو - لینک به بخش‌های موجود
  const menuItems = [
    { key: 'home', id: 'home' },
    { key: 'buy-packages', id: 'buy-packages' },
    { key: 'payment', id: 'payment' },
    { key: 'hall-of-fame', id: 'hall-of-fame' }
  ];

  // بستن منو با کلیک روی لینک
  const handleMenuClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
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
          <div className="flex justify-between items-center h-16 md:h-24">
            {/* لوگو */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              className="relative group flex-shrink-0"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-yellow-600/20 blur-xl group-hover:blur-2xl transition-all" />
              
              <div className="relative flex items-center space-x-2 rtl:space-x-reverse bg-black/30 backdrop-blur-sm px-3 md:px-6 py-2 md:py-3 rounded-2xl border border-yellow-400/30 overflow-hidden">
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

                <svg className="w-5 h-5 md:w-8 md:h-8 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>

                <span className="text-lg md:text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 text-transparent bg-clip-text">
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
              {menuItems.map((item, index) => (
                <motion.a
                  key={item.key}
                  href={`#${item.id}`}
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
                  {t(`header.${item.key}`)}
                </motion.a>
              ))}
            </nav>

            {/* دکمه‌های راست */}
            <div className="flex items-center space-x-2 md:space-x-3 rtl:space-x-reverse">
              <ThemeSwitcher />
              <LanguageSwitcher />
              <WalletConnect />
              
              {/* دکمه منوی موبایل */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden relative w-10 h-10 rounded-xl bg-black/30 backdrop-blur-sm border border-yellow-400/30 flex items-center justify-center hover:border-yellow-400 transition-colors"
                aria-label="Toggle menu"
              >
                <div className="w-5 h-5 flex flex-col justify-center items-center gap-1.5">
                  <motion.span
                    animate={{ rotate: mobileMenuOpen ? 45 : 0, y: mobileMenuOpen ? 6 : 0 }}
                    className="w-5 h-0.5 bg-white rounded-full transition-all"
                  />
                  <motion.span
                    animate={{ opacity: mobileMenuOpen ? 0 : 1 }}
                    className="w-5 h-0.5 bg-white rounded-full transition-all"
                  />
                  <motion.span
                    animate={{ rotate: mobileMenuOpen ? -45 : 0, y: mobileMenuOpen ? -6 : 0 }}
                    className="w-5 h-0.5 bg-white rounded-full transition-all"
                  />
                </div>
              </button>
            </div>
          </div>

          {/* نوار پیشرفت اسکرول */}
          <motion.div
            className="h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-600"
            style={{ scaleX: scrolled ? 1 : 0, transformOrigin: 'left' }}
          />
        </div>
      </motion.header>

      {/* منوی موبایل */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 md:top-24 left-0 right-0 z-40 bg-black/95 backdrop-blur-xl border-b border-yellow-400/30 md:hidden"
          >
            <div className="container mx-auto px-4 py-6">
              <nav className="flex flex-col space-y-4">
                {menuItems.map((item, index) => (
                  <motion.a
                    key={item.key}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={handleMenuClick}
                    className={`text-lg font-medium px-4 py-3 rounded-xl transition ${
                      theme === 'dark'
                        ? 'text-gray-300 hover:text-yellow-400 hover:bg-yellow-400/10'
                        : 'text-gray-600 hover:text-yellow-600 hover:bg-yellow-400/10'
                    }`}
                  >
                    {t(`header.${item.key}`)}
                  </motion.a>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;