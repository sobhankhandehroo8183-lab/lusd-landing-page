// src/components/common/LanguageSwitcher.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';

const languages = [
  { code: 'fa', name: 'فارسی', flag: '🇮🇷', dir: 'rtl' },
  { code: 'en', name: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { code: 'zh', name: '中文', flag: '🇨🇳', dir: 'ltr' },
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    const newSparkles = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 2,
    }));
    setSparkles(newSparkles);
  }, []);

  const changeLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    setIsOpen(false);
  };

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  return (
    <div className="relative">
      {/* دکمه اصلی */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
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

        {/* آیکون */}
        <span className="relative z-10 text-2xl filter drop-shadow-lg">
          {currentLanguage.flag}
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

      {/* منوی کشویی */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute top-full mt-2 right-0 z-50"
          >
            <div className="bg-black/40 backdrop-blur-xl rounded-3xl border-2 border-yellow-400/30 p-2 shadow-2xl min-w-[200px]">
              {languages.map((lang) => (
                <motion.button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`w-full flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-xl transition-all ${
                    i18n.language === lang.code
                      ? 'bg-gradient-to-r from-yellow-400/30 to-yellow-600/30 border border-yellow-400/50'
                      : 'hover:bg-white/10 border border-transparent'
                  }`}
                  whileHover={{ scale: 1.02, x: 2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-xl">{lang.flag}</span>
                  <span className="text-white text-sm font-medium flex-1 text-right">
                    {lang.name}
                  </span>
                  {i18n.language === lang.code && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-2 h-2 bg-yellow-400 rounded-full"
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSwitcher;