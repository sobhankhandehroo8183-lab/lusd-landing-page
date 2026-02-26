// src/components/common/ProgressGauge.jsx
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { BsCoin } from 'react-icons/bs';

const ProgressGauge = ({ current = 0, max = 1000, size = 200 }) => {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  
  const progress = (current / max) * 100;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const gaugeRef = useRef(null);

  useEffect(() => {
    const controls = animate(count, current, { 
      duration: 2,
      ease: 'easeOut'
    });
    return controls.stop;
  }, [current, count]);

  return (
    <div className="relative" style={{ width: size, height: size }} ref={gaugeRef}>
      {/* SVG دایره‌ای */}
      <svg width={size} height={size} className="transform -rotate-90">
        {/* دایره پس‌زمینه */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#374151"
          strokeWidth="12"
        />
        
        {/* دایره پیشرفت با انیمیشن */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />
        
        {/* گرادیانت */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
      </svg>

      {/* متن وسط */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div 
          key={current}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-3xl font-bold text-white"
        >
          {Math.round(current)}
        </motion.div>
        <div className="text-sm text-gray-400">/ {max}</div>
        <BsCoin className="text-yellow-400 mt-2" />
      </div>

      {/* انیمیشن نقطه‌های دور دایره */}
      <motion.div
        className="absolute top-0 left-1/2 w-3 h-3 bg-purple-500 rounded-full shadow-lg shadow-purple-500/50"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          rotate: { duration: 3, repeat: Infinity, ease: 'linear' },
        }}
        style={{
          transformOrigin: `${size/2}px ${size/2}px`,
          x: '-50%',
          y: '-50%'
        }}
      />
    </div>
  );
};

export default ProgressGauge;