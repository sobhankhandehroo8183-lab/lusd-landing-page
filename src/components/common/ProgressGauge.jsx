import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';
import LUSDCoin from './LUSDCoin';

const ProgressGauge = ({ current = 0, max = 1000, size = 200 }) => {
  const circumference = 2 * Math.PI * 80;
  const progress = (current / max) * 100;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  
  const pathRef = useRef(null);
  const countRef = useRef(null);
  
  // انیمیشن شمارنده
  useEffect(() => {
    if (countRef.current) {
      const start = 0;
      const end = current;
      const duration = 2000;
      const startTime = performance.now();
      
      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        const value = Math.round(start + (end - start) * eased);
        
        if (countRef.current) {
          countRef.current.textContent = value.toLocaleString();
        }
        
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };
      
      requestAnimationFrame(updateCounter);
    }
  }, [current]);

  // انیمیشن حلقه
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { stiffness: 100, damping: 20 });

  useEffect(() => {
    motionValue.set(strokeDashoffset);
  }, [strokeDashoffset]);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* دایره پس‌زمینه */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={80}
          fill="none"
          stroke="#374151"
          strokeWidth="12"
        />
        
        {/* دایره پیشرفت - طلایی */}
        <motion.circle
          ref={pathRef}
          cx={size / 2}
          cy={size / 2}
          r={80}
          fill="none"
          stroke="url(#goldenGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: strokeDashoffset }}
          transition={{ duration: 2, ease: "easeOut" }}
          style={{
            strokeDasharray: circumference,
          }}
        />
        
        {/* گرادیانت طلایی */}
        <defs>
          <linearGradient id="goldenGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FBBF24" />    {/* yellow-400 */}
            <stop offset="50%" stopColor="#F59E0B" />    {/* yellow-500 */}
            <stop offset="100%" stopColor="#D97706" />   {/* yellow-600 */}
          </linearGradient>
          
          {/* افکت درخشان */}
          <radialGradient id="glowEffect" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      
      {/* محتوای وسط */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* سکه در حال چرخش */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="mb-1"
        >
          <LUSDCoin size={36} variant="gold" text="L" />
        </motion.div>
        
        {/* عدد */}
        <div className="text-3xl font-bold text-white" ref={countRef}>
          0
        </div>
        
        {/* برچسب */}
        <div className="text-xs text-yellow-400/70 font-medium mt-0.5">
          LUSD
        </div>
      </div>
      
      {/* افکت درخشش */}
      <div 
        className="absolute inset-0 pointer-events-none rounded-full"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(251, 191, 36, 0.1) 0%, transparent 70%)',
        }}
      />
    </div>
  );
};

export default ProgressGauge;