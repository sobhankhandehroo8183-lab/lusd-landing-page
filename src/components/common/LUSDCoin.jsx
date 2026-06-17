import { motion } from 'framer-motion';

const LUSDCoin = ({ 
  size = 40, 
  className = '', 
  animate = true, 
  variant = 'gold', 
  text = 'LUSD',
  onClick = null 
}) => {
  const coinVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.2,
      rotate: 360,
      transition: { duration: 0.8 }
    },
    pulse: {
      scale: [1, 1.08, 1],
      transition: { 
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const colors = {
    gold: {
      main: 'from-yellow-400 to-yellow-600',
      text: 'text-yellow-900',
      border: 'border-yellow-300'
    },
    white: {
      main: 'from-gray-100 to-gray-300',
      text: 'text-gray-800',
      border: 'border-gray-200'
    }
  };

  const selectedColor = colors[variant] || colors.gold;

  // تعیین اندازه فونت بر اساس سایز سکه
  const getFontSize = () => {
    if (size <= 16) return 'text-[8px]';
    if (size <= 24) return 'text-[10px]';
    if (size <= 32) return 'text-xs';
    if (size <= 48) return 'text-sm';
    return 'text-base';
  };

  return (
    <motion.div
      className={`relative rounded-full bg-gradient-to-br ${selectedColor.main} flex items-center justify-center font-bold shadow-xl border-2 ${selectedColor.border} ${className}`}
      style={{
        width: size,
        height: size,
        minWidth: size,
        minHeight: size,
        boxShadow: variant === 'gold' 
          ? '0 0 15px rgba(255,215,0,0.5), inset 0 -2px 5px rgba(0,0,0,0.2)' 
          : '0 0 10px rgba(255,255,255,0.3), inset 0 -2px 5px rgba(0,0,0,0.1)',
      }}
      variants={animate ? coinVariants : {}}
      whileHover="hover"
      animate={animate ? "pulse" : "initial"}
      onClick={onClick}
      role={onClick ? "button" : "img"}
      tabIndex={onClick ? 0 : -1}
    >
      <span className={`${getFontSize()} font-bold ${selectedColor.text} select-none`}>
        {text}
      </span>
    </motion.div>
  );
};

export default LUSDCoin;