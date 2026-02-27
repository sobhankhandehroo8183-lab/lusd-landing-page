// src/components/home/GameStage.jsx
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { 
  BsCheckCircleFill,
  BsCircle,
  BsArrowRight
} from 'react-icons/bs';

const GameStage = () => {
  const { t } = useTranslation();
  const [currentStage, setCurrentStage] = useState(0);

  const stages = [
    { id: 1, name: t('game.stages.buyToken'), icon: '🛒' },
    { id: 2, name: t('game.stages.game'), icon: '🎮' },
    { id: 3, name: t('game.stages.vote8'), icon: '👥' },
    { id: 4, name: t('game.stages.vote4'), icon: '👤' },
    { id: 5, name: t('game.stages.vote2'), icon: '🤝' },
    { id: 6, name: t('game.stages.final'), icon: '🏆' }
  ];

  return (
    <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-5 border border-gray-700">
      {/* تایتل نقشه راه */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="w-1 h-5 bg-yellow-400 rounded-full"></span>
          {t('game.title')}
        </h3>
        <span className="text-xs text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full">
          {t('game.stage')} {currentStage + 1}/{stages.length}
        </span>
      </div>

      {/* استیج‌ها به صورت دایره‌ای */}
      <div className="relative">
        {/* خط اتصال بین استیج‌ها */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-700">
          <motion.div
            className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600"
            initial={{ width: '0%' }}
            animate={{ width: `${(currentStage / (stages.length - 1)) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* استیج‌ها */}
        <div className="relative flex justify-between">
          {stages.map((stage, index) => {
            const isActive = index === currentStage;
            const isCompleted = index < currentStage;
            
            return (
              <div
                key={stage.id}
                onClick={() => setCurrentStage(index)}
                className="relative cursor-pointer group"
              >
                {/* دایره استیج */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center text-lg
                    transition-all duration-300 relative z-10
                    ${isActive 
                      ? 'bg-yellow-400 text-gray-900 ring-4 ring-yellow-400/30' 
                      : isCompleted
                        ? 'bg-green-500/20 text-green-400 border-2 border-green-500'
                        : 'bg-gray-700 text-gray-400 border-2 border-gray-600'
                    }
                  `}
                >
                  {isCompleted ? <BsCheckCircleFill size={16} /> : stage.icon}
                </motion.div>

                {/* نام استیج (مخفی در حالت عادی، نمایش در هاور) */}
                <div className="absolute top-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                  <span className="text-xs bg-gray-800 text-white px-2 py-1 rounded-lg border border-gray-700">
                    {stage.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* اطلاعات مرحله فعلی */}
      <div className="mt-6 p-3 bg-gray-700/30 rounded-xl border border-gray-600">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400">{t('game.current')}</span>
            <p className="text-white font-medium flex items-center gap-2">
              {stages[currentStage].icon}
              {stages[currentStage].name}
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs text-gray-400">{t('game.participants')}</span>
            <p className="text-yellow-400 font-bold">2,847</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameStage;