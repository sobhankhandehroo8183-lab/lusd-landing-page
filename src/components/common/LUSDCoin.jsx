// src/components/common/LUSDCoin.jsx
import { motion } from 'framer-motion';

const LUSDCoin = ({ size = 40, className = '', animate = true }) => {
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

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      variants={animate ? coinVariants : {}}
      whileHover="hover"
      animate={animate ? "pulse" : ""}
    >
      {/* تعریف گرادیانت‌ها */}
      <defs>
        <linearGradient id="goldMain" x1="20%" y1="20%" x2="80%" y2="80%">
          <stop offset="0%" stopColor="#FFD700" />
          <stop offset="50%" stopColor="#FDB931" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
        
        <linearGradient id="goldEdge" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFF9E6" />
          <stop offset="50%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#CD7F32" />
        </linearGradient>
        
        <radialGradient id="shine" cx="30%" cy="30%" r="50%">
          <stop offset="0%" stopColor="white" stopOpacity="0.9" />
          <stop offset="80%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        
        <filter id="coinShadow">
          <feDropShadow dx="3" dy="5" stdDeviation="4" floodOpacity="0.3"/>
        </filter>
      </defs>

      {/* بدنه اصلی سکه */}
      <circle 
        cx="60" 
        cy="60" 
        r="50" 
        fill="url(#goldMain)" 
        filter="url(#coinShadow)"
      />
      
      {/* لبه سکه */}
      <circle 
        cx="60" 
        cy="60" 
        r="50" 
        fill="none" 
        stroke="url(#goldEdge)" 
        strokeWidth="5"
      />
      
      {/* حلقه داخلی ساده */}
      <circle 
        cx="60" 
        cy="60" 
        r="40" 
        fill="none" 
        stroke="rgba(255,255,200,0.2)" 
        strokeWidth="2"
      />
      
      {/* براقیت اصلی */}
      <circle 
        cx="40" 
        cy="45" 
        r="25" 
        fill="url(#shine)" 
      />
      
      {/* نوشته LUSD درشت و واضح */}
      <text
        x="60"
        y="75"
        textAnchor="middle"
        fill="white"
        fontSize="38"
        fontWeight="bold"
        fontFamily="Inter, Arial, sans-serif"
        stroke="#8B4513"
        strokeWidth="3"
        paintOrder="stroke"
      >
        LUSD
      </text>
    </motion.svg>
  );
};

export default LUSDCoin;