// src/components/common/AnimatedBox.jsx
import { motion, useMotionValue, useTransform, animate, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import LUSDCoin from './LUSDCoin';

const AnimatedBox = ({ coins = 0, maxCoins = 1000 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [sparkles, setSparkles] = useState([]);

  // محاسبه درصد و حجم صندوق
  const percentage = (coins / maxCoins) * 100;
  const boxScale = 0.9 + (coins / maxCoins) * 0.3;

  // انیمیشن عدد پیشرفت
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, percentage, { duration: 2 });
    return controls.stop;
  }, [percentage, count]);

  // ایجاد ذرات براق
  useEffect(() => {
    const newSparkles = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 2,
      delay: Math.random() * 3,
    }));
    setSparkles(newSparkles);
  }, []);

  // انیمیشن شناور
  const floatAnimation = {
    y: ['-5px', '5px', '-5px'],
    rotateZ: [-0.5, 0.5, -0.5],
    transition: {
      y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
      rotateZ: { duration: 7, repeat: Infinity, ease: 'easeInOut' }
    }
  };

  // افکت شیشه‌ای قلک
  const glassEffect = {
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(15px)',
    WebkitBackdropFilter: 'blur(15px)',
    border: '2px solid rgba(255, 215, 0, 0.4)',
    boxShadow: `
      0 20px 40px rgba(0, 0, 0, 0.4),
      inset 0 0 50px rgba(255, 255, 255, 0.2),
      inset 0 -10px 20px rgba(0, 0, 0, 0.2),
      0 0 0 2px rgba(255, 215, 0, 0.2) inset
    `,
  };

  // شکل قلک (بدنه اصلی)
  const piggyBodyShape = {
    borderRadius: '50% 50% 40% 40% / 60% 60% 30% 30%',
  };

  // شکل سر قلک
  const piggyHeadShape = {
    borderRadius: '50%',
  };

  // شکل گوش‌ها
  const earShape = {
    borderRadius: '50% 50% 0 0',
  };

  // شکل پوزه
  const snoutShape = {
    borderRadius: '40%',
  };

  return (
    <motion.div
      className="relative cursor-pointer perspective-1000"
      animate={floatAnimation}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => setIsOpen(!isOpen)}
      style={{ scale: boxScale }}
    >
      {/* لایه نور پس‌زمینه */}
      <motion.div
        className="absolute inset-0"
        style={{
          ...piggyBodyShape,
          background: 'radial-gradient(circle at 30% 30%, rgba(255,215,0,0.3), transparent 70%)',
          filter: 'blur(30px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* بدنه اصلی قلک */}
      <motion.div
        className="relative w-80 h-80"
        style={glassEffect}
        animate={{
          boxShadow: isHovered 
            ? `
                0 30px 60px rgba(0,0,0,0.5),
                inset 0 0 70px rgba(255,255,255,0.3),
                inset 0 -15px 30px rgba(0,0,0,0.3),
                0 0 0 3px rgba(255,215,0,0.5) inset,
                0 0 30px rgba(255,215,0,0.5)
              `
            : `
                0 20px 40px rgba(0,0,0,0.4),
                inset 0 0 50px rgba(255,255,255,0.2),
                inset 0 -10px 20px rgba(0,0,0,0.2),
                0 0 0 2px rgba(255,215,0,0.3) inset,
                0 0 20px rgba(255,215,0,0.3)
              `
        }}
      >
        {/* بدنه با شکل قلک */}
        <div className="absolute inset-0" style={piggyBodyShape}>
          {/* بازتاب نور روی شیشه */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3), transparent 70%)',
              ...piggyBodyShape,
            }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          {/* سر قلک */}
          <div
            className="absolute w-32 h-32"
            style={{
              ...piggyHeadShape,
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
              border: '2px solid rgba(255,215,0,0.3)',
              top: '-40px',
              left: '50%',
              transform: 'translateX(-50%)',
              boxShadow: 'inset 0 0 30px rgba(255,255,255,0.2)',
            }}
          >
            {/* چشم چپ */}
            <div
              className="absolute w-6 h-6 bg-white rounded-full"
              style={{ left: '20px', top: '30px' }}
            >
              <div className="absolute w-3 h-3 bg-black rounded-full" style={{ left: '2px', top: '2px' }} />
            </div>

            {/* چشم راست */}
            <div
              className="absolute w-6 h-6 bg-white rounded-full"
              style={{ right: '20px', top: '30px' }}
            >
              <div className="absolute w-3 h-3 bg-black rounded-full" style={{ right: '2px', top: '2px' }} />
            </div>

            {/* پوزه */}
            <div
              className="absolute w-16 h-12"
              style={{
                ...snoutShape,
                background: 'rgba(255,215,0,0.2)',
                border: '2px solid rgba(255,215,0,0.4)',
                bottom: '-10px',
                left: '50%',
                transform: 'translateX(-50%)',
              }}
            >
              {/* سوراخ‌های بینی */}
              <div className="absolute w-3 h-3 bg-black/30 rounded-full left-3 top-4" />
              <div className="absolute w-3 h-3 bg-black/30 rounded-full right-3 top-4" />
            </div>
          </div>

          {/* گوش چپ */}
          <div
            className="absolute w-8 h-12"
            style={{
              ...earShape,
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
              border: '2px solid rgba(255,215,0,0.3)',
              top: '-60px',
              left: '50px',
              transform: 'rotate(-15deg)',
              boxShadow: 'inset 0 0 20px rgba(255,255,255,0.2)',
            }}
          />

          {/* گوش راست */}
          <div
            className="absolute w-8 h-12"
            style={{
              ...earShape,
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
              border: '2px solid rgba(255,215,0,0.3)',
              top: '-60px',
              right: '50px',
              transform: 'rotate(15deg)',
              boxShadow: 'inset 0 0 20px rgba(255,255,255,0.2)',
            }}
          />

          {/* شکاف قلک (محل ورود سکه) */}
          <div
            className="absolute w-16 h-3 bg-black/30 rounded-full"
            style={{
              top: '40px',
              left: '50%',
              transform: 'translateX(-50%)',
              border: '1px solid rgba(255,215,0,0.5)',
              boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.3)',
            }}
          />

          {/* پاهای قلک */}
          <div className="absolute bottom-0 left-12 w-8 h-6 bg-white/20 backdrop-blur-md rounded-t-lg border border-yellow-400/30" />
          <div className="absolute bottom-0 right-12 w-8 h-6 bg-white/20 backdrop-blur-md rounded-t-lg border border-yellow-400/30" />
          <div className="absolute bottom-0 left-32 w-8 h-6 bg-white/20 backdrop-blur-md rounded-t-lg border border-yellow-400/30" />
          <div className="absolute bottom-0 right-32 w-8 h-6 bg-white/20 backdrop-blur-md rounded-t-lg border border-yellow-400/30" />

          {/* سکه‌های داخل */}
          <div className="absolute inset-0 overflow-hidden" style={piggyBodyShape}>
            {[...Array(Math.min(coins, 20))].map((_, i) => {
              const x = 20 + Math.random() * 60;
              const y = 30 + Math.random() * 40;
              const rotation = Math.random() * 360;
              const scale = 0.8 + Math.random() * 0.6;

              return (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    rotate: `${rotation}deg`,
                    scale: scale,
                    filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.5))',
                  }}
                  animate={{
                    y: [0, -8, 0],
                    rotate: [rotation, rotation + 15, rotation - 10, rotation],
                  }}
                  transition={{
                    duration: 6 + Math.random() * 4,
                    delay: i * 0.1,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                >
                  <LUSDCoin size={36} />
                </motion.div>
              );
            })}
          </div>

          {/* ذرات براق */}
          {sparkles.map((sparkle) => (
            <motion.div
              key={sparkle.id}
              className="absolute bg-white rounded-full pointer-events-none"
              style={{
                width: sparkle.size,
                height: sparkle.size,
                left: `${sparkle.x}%`,
                top: `${sparkle.y}%`,
                filter: 'blur(2px)',
                boxShadow: '0 0 15px gold',
                zIndex: 20,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.8, 0],
              }}
              transition={{
                duration: 2.5,
                delay: sparkle.delay,
                repeat: Infinity,
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* نمایش درصد */}
      <motion.div
        className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 bg-black/40 backdrop-blur-lg px-6 py-3 rounded-full border-2 border-yellow-400/60"
        style={{
          boxShadow: '0 10px 20px rgba(0,0,0,0.3), 0 0 20px rgba(255,215,0,0.3)',
        }}
        animate={{ scale: isHovered ? 1.05 : 1 }}
      >
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <LUSDCoin size={24} />
          <span className="text-white font-bold text-lg">
            <motion.span>{rounded}</motion.span>%
          </span>
          <span className="text-gray-300 text-sm">
            {coins} / {maxCoins}
          </span>
        </div>
      </motion.div>

      {/* نوشته راهنما */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute -bottom-32 left-1/2 transform -translate-x-1/2 text-center"
          >
            <p className="text-sm font-bold text-yellow-400 drop-shadow-lg">
              {isOpen ? '✨ کلیک کنید تا بسته شود' : '🔮 کلیک کنید تا باز شود'}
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