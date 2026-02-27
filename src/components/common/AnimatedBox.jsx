// src/components/common/AnimatedBox.jsx
import { motion, useMotionValue, useTransform, animate, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import LUSDCoin from './LUSDCoin';

const AnimatedBox = ({ coins = 450, maxCoins = 1000 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [sparkles, setSparkles] = useState([]);

  // محاسبه درصد و حجم صندوق
  const percentage = (coins / maxCoins) * 100;
  
  // انیمیشن عدد پیشرفت
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, percentage, { duration: 1.5 });
    return controls.stop;
  }, [percentage, count]);

  // ایجاد شمع‌های دور صندوق
  useEffect(() => {
    const newSparkles = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: [15, 85, 5, 95, 20, 80, 10, 90][i],
      y: [10, 15, 50, 55, 85, 90, 40, 70][i],
      size: 4 + Math.random() * 4,
      delay: Math.random() * 3,
    }));
    setSparkles(newSparkles);
  }, []);

  // انیمیشن شناور آرام
  const floatAnimation = {
    y: ['-3px', '3px', '-3px'],
    transition: {
      y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
    }
  };

  return (
    <motion.div
      className="relative cursor-pointer perspective-1000 flex items-center justify-center"
      animate={floatAnimation}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => setIsOpen(!isOpen)}
    >
      {/* شمع‌های دور صندوق - نورپردازی */}
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          className="absolute rounded-full pointer-events-none z-20"
          style={{
            width: sparkle.size * 2,
            height: sparkle.size * 2,
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
            background: 'radial-gradient(circle, rgba(255,215,0,0.6) 0%, rgba(255,215,0,0) 70%)',
            filter: 'blur(4px)',
            boxShadow: '0 0 20px rgba(255,215,0,0.5)',
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 3,
            delay: sparkle.delay,
            repeat: Infinity,
          }}
        />
      ))}

      {/* صندوق اصلی - استوانه شیشه‌ای با خطوط طلایی */}
      <div className="relative w-80 h-96 flex items-center justify-center">
        {/* بدنه اصلی استوانه */}
        <div className="absolute inset-0 overflow-hidden rounded-[50%_50%_40%_40%_/_30%_30%_40%_40%] border-2 border-yellow-400/60 bg-gradient-to-b from-white/5 to-transparent backdrop-blur-sm"
          style={{
            boxShadow: '0 0 30px rgba(255,215,0,0.3), inset 0 0 30px rgba(255,215,0,0.2), inset 0 -10px 20px rgba(0,0,0,0.3)',
          }}
        >
          {/* خطوط افقی شیشه - طلایی */}
          <div className="absolute top-1/4 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent"></div>
          <div className="absolute top-2/4 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent"></div>
          <div className="absolute top-3/4 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent"></div>
          
          {/* خطوط عمودی طلایی */}
          <div className="absolute top-0 left-1/4 w-[2px] h-full bg-gradient-to-b from-transparent via-yellow-400/40 to-transparent"></div>
          <div className="absolute top-0 left-3/4 w-[2px] h-full bg-gradient-to-b from-transparent via-yellow-400/40 to-transparent"></div>
          
          {/* درخشش داخلی */}
          <div className="absolute inset-0 bg-gradient-to-t from-yellow-400/10 to-transparent"></div>
        </div>

        {/* نوشته LUSD روی صندوق */}
        <div className="absolute left-10 top-1/3 text-4xl font-bold text-white/80 rotate-[-10deg]" style={{ textShadow: '0 0 10px gold' }}>
          LUSD
        </div>

        {/* عدد 1,000,000 روی صندوق */}
        <div className="absolute right-5 bottom-1/3 text-2xl font-bold text-white/80">
          1,000,000
        </div>

        {/* درصد 75% با دایره */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-4 border-yellow-400/60 flex items-center justify-center backdrop-blur-md bg-black/20"
          style={{ boxShadow: '0 0 30px rgba(255,215,0,0.5)' }}
        >
          <span className="text-3xl font-bold text-yellow-400">{Math.round(percentage)}%</span>
        </div>

        {/* توکن‌های داخل صندوق - بزرگ و واضح */}
        <div className="absolute inset-0 overflow-hidden">
          {/* ردیف اول توکن‌ها */}
          <motion.div
            className="absolute left-[15%] top-[15%]"
            animate={{ y: [0, -5, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 4, delay: 0, repeat: Infinity }}
          >
            <LUSDCoin size={48} variant="gold" />
          </motion.div>
          
          <motion.div
            className="absolute right-[20%] top-[20%]"
            animate={{ y: [0, -8, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 5, delay: 0.5, repeat: Infinity }}
          >
            <LUSDCoin size={52} variant="white" />
          </motion.div>
          
          <motion.div
            className="absolute left-[40%] top-[30%]"
            animate={{ y: [0, -6, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 4.5, delay: 1, repeat: Infinity }}
          >
            <LUSDCoin size={44} variant="gold" />
          </motion.div>
          
          <motion.div
            className="absolute right-[35%] top-[45%]"
            animate={{ y: [0, -7, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 5.5, delay: 1.5, repeat: Infinity }}
          >
            <LUSDCoin size={50} variant="white" />
          </motion.div>
          
          <motion.div
            className="absolute left-[25%] bottom-[25%]"
            animate={{ y: [0, -9, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 6, delay: 2, repeat: Infinity }}
          >
            <LUSDCoin size={56} variant="gold" />
          </motion.div>
          
          <motion.div
            className="absolute right-[15%] bottom-[15%]"
            animate={{ y: [0, -5, 0], rotate: [0, -6, 0] }}
            transition={{ duration: 4, delay: 2.5, repeat: Infinity }}
          >
            <LUSDCoin size={46} variant="white" />
          </motion.div>
          
          <motion.div
            className="absolute left-[60%] bottom-[40%]"
            animate={{ y: [0, -8, 0], rotate: [0, 7, 0] }}
            transition={{ duration: 5, delay: 3, repeat: Infinity }}
          >
            <LUSDCoin size={54} variant="gold" />
          </motion.div>
          
          <motion.div
            className="absolute right-[55%] top-[60%]"
            animate={{ y: [0, -6, 0], rotate: [0, -7, 0] }}
            transition={{ duration: 4.5, delay: 3.5, repeat: Infinity }}
          >
            <LUSDCoin size={48} variant="white" />
          </motion.div>
          
          {/* توکن با نوشته USD */}
          <motion.div
            className="absolute left-[45%] top-[55%]"
            animate={{ y: [0, -7, 0], rotate: [0, 9, 0] }}
            transition={{ duration: 5, delay: 4, repeat: Infinity }}
          >
            <LUSDCoin size={50} variant="gold" text="USD" />
          </motion.div>
          
          <motion.div
            className="absolute right-[45%] bottom-[35%]"
            animate={{ y: [0, -6, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 4.5, delay: 4.5, repeat: Infinity }}
          >
            <LUSDCoin size={46} variant="white" text="USD" />
          </motion.div>
        </div>

        {/* پایه صندوق */}
        <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-48 h-3 rounded-full bg-gradient-to-r from-yellow-400/30 via-yellow-400/60 to-yellow-400/30 blur-sm"></div>
        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-32 h-2 rounded-full bg-gradient-to-r from-yellow-400/20 via-yellow-400/40 to-yellow-400/20 blur-md"></div>
      </div>

      {/* آمار پایین صندوق */}
      <div className="absolute -bottom-24 left-1/2 transform -translate-x-1/2 flex gap-8 bg-black/40 backdrop-blur-md px-6 py-3 rounded-full border border-yellow-400/30">
        <div className="text-center">
          <div className="text-xs text-gray-400">Balance</div>
          <div className="text-lg font-bold text-white">{coins.toLocaleString()}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-400">Target</div>
          <div className="text-lg font-bold text-white">{maxCoins.toLocaleString()}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-400">Count</div>
          <div className="text-lg font-bold text-white">{Math.floor(coins / 10)}</div>
        </div>
      </div>

      {/* نوشته راهنما در هاور */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute -bottom-32 left-1/2 transform -translate-x-1/2 text-center"
          >
            <p className="text-sm font-bold text-yellow-400 drop-shadow-lg">
              {isOpen ? '✨ بستن' : '🔮 باز کردن'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx="true">{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </motion.div>
  );
};

export default AnimatedBox;