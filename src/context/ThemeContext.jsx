// src/context/ThemeContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');
  const [mounted, setMounted] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  // لوڈ تھیم از localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('light', savedTheme === 'light');
    }
    setMounted(true);
  }, []);

  // ذخیره تھیم و اعمال کلاس
  useEffect(() => {
    if (mounted) {
      localStorage.setItem('theme', theme);
      document.documentElement.classList.toggle('light', theme === 'light');
      
      // انیمیشن تغییر تم
      const overlay = document.createElement('div');
      overlay.className = 'fixed inset-0 z-[9999] pointer-events-none transition-all duration-1000';
      overlay.style.background = theme === 'light' 
        ? 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 100%)'
        : 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)';
      document.body.appendChild(overlay);
      
      setTimeout(() => {
        overlay.remove();
      }, 1000);
    }
  }, [theme, mounted]);

  // ردیابی موس برای افکت‌های ویژه
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const value = {
    theme,
    toggleTheme,
    mounted,
    cursorPosition,
    isHovering,
    setIsHovering
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
      
      {/* افکت موس کاستوم */}
      {mounted && (
        <motion.div
          className="fixed w-8 h-8 pointer-events-none z-[9999] mix-blend-difference hidden md:block"
          animate={{
            x: cursorPosition.x - 16,
            y: cursorPosition.y - 16,
            scale: isHovering ? 2 : 1,
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 28 }}
        >
          <div className={`w-full h-full rounded-full ${
            theme === 'dark' ? 'bg-white' : 'bg-black'
          }`} />
        </motion.div>
      )}
    </ThemeContext.Provider>
  );
};