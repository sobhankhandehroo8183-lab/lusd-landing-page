// src/components/common/ThemeSwitcher.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useState, useEffect } from 'react';

const ThemeSwitcher = () => {
  const { theme, toggleTheme, mounted } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [sparkles, setSparkles] = useState([]);

  // ذرات براق
  useEffect(() => {
    if (mounted) {
      const newSparkles = Array.from({ length: 8 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 2,
      }));
      setSparkles(newSparkles);
    }
  }, [theme, mounted]);

  if (!mounted) return null;

  return (
    <div className="relative">
      {/* دکمه اصلی - آبجکت گرافیکی طلایی */}
      <motion.button
        onClick={toggleTheme}
        onHoverStart={() => setIsOpen(true)}
        onHoverEnd={() => setIsOpen(false)}
        className="group relative w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 backdrop-blur-xl border-2 border-yellow-400/40 flex items-center justify-center overflow-hidden"
        whileHover={{ scale: 1.05, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: isOpen 
            ? '0 0 30px rgba(255,215,0,0.5), inset 0 0 20px rgba(255,215,0,0.3)'
            : '0 10px 20px rgba(0,0,0,0.2), inset 0 0 20px rgba(255,255,255,0.1)'
        }}
      >
        {/* افکت شیشه‌ای */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
        
        {/* ذرات براق */}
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

        {/* آیکون اصلی */}
        <motion.div
          key={theme}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 180 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="relative z-10 text-2xl filter drop-shadow-lg"
        >
          {theme === 'dark' ? '🌙' : '☀️'}
        </motion.div>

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

      {/* منوی تنظیمات */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute top-full mt-2 right-0 z-50"
          >
            <div className="bg-black/40 backdrop-blur-xl rounded-3xl border-2 border-yellow-400/30 p-4 shadow-2xl min-w-[220px]">
              {/* گزینه‌های تم */}
              <div className="space-y-2">
                {/* تم تاریک */}
                <motion.button
                  onClick={() => theme !== 'dark' && toggleTheme()}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                    theme === 'dark'
                      ? 'bg-gradient-to-r from-yellow-400/30 to-yellow-600/30 border border-yellow-400/50'
                      : 'hover:bg-white/10 border border-transparent'
                  }`}
                  whileHover={{ scale: 1.02, x: 2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <span className="text-xl">🌙</span>
                    <span className="text-white text-sm font-medium">حالت شب</span>
                  </div>
                  {theme === 'dark' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-2 h-2 bg-yellow-400 rounded-full"
                    />
                  )}
                </motion.button>

                {/* تم روشن */}
                <motion.button
                  onClick={() => theme !== 'light' && toggleTheme()}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                    theme === 'light'
                      ? 'bg-gradient-to-r from-yellow-400/30 to-yellow-600/30 border border-yellow-400/50'
                      : 'hover:bg-white/10 border border-transparent'
                  }`}
                  whileHover={{ scale: 1.02, x: 2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <span className="text-xl">☀️</span>
                    <span className="text-white text-sm font-medium">حالت روز</span>
                  </div>
                  {theme === 'light' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-2 h-2 bg-yellow-400 rounded-full"
                    />
                  )}
                </motion.button>
              </div>

              {/* خط جداکننده */}
              <div className="h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent my-3" />

              {/* وضعیت فعلی */}
              <div className="px-4 py-2 text-xs text-yellow-400/70 flex items-center justify-between">
                <span>🎨 تم {theme === 'dark' ? 'تاریک' : 'روشن'} فعال است</span>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="w-4 h-4 border-2 border-yellow-400/50 border-t-transparent rounded-full"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeSwitcher;