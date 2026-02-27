// src/components/home/GameStage.jsx
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { 
  BsCoin, 
  BsController, 
  BsPeople, 
  BsTrophy,
  BsArrowRight,
  BsCheckCircle 
} from 'react-icons/bs';

const GameStage = () => {
  const { t } = useTranslation();
  const [currentStage, setCurrentStage] = useState(0);
  const [timeLeft, setTimeLeft] = useState('');

  // مراحل بازی
  const stages = [
    {
      id: 0,
      name: t('game.stages.buyToken'),
      icon: <BsCoin className="text-3xl" />,
      color: 'from-yellow-500 to-orange-500',
      description: t('game.stages.buyToken'),
      status: 'active',
      progress: 75,
      startDate: '2026-02-01',
      endDate: '2026-03-01'
    },
    {
      id: 1,
      name: t('game.stages.game'),
      icon: <BsController className="text-3xl" />,
      color: 'from-purple-500 to-pink-500',
      description: t('game.stages.game'),
      status: 'upcoming',
      progress: 0,
      startDate: '2026-03-01',
      endDate: '2026-03-15'
    },
    {
      id: 2,
      name: t('game.stages.vote8'),
      icon: <BsPeople className="text-3xl" />,
      color: 'from-blue-500 to-cyan-500',
      description: t('game.stages.vote8'),
      status: 'upcoming',
      progress: 0,
      startDate: '2026-03-15',
      endDate: '2026-03-30'
    },
    {
      id: 3,
      name: t('game.stages.final'),
      icon: <BsTrophy className="text-3xl" />,
      color: 'from-green-500 to-emerald-500',
      description: t('game.stages.final'),
      status: 'upcoming',
      progress: 0,
      startDate: '2026-03-30',
      endDate: '2026-04-15'
    }
  ];

  // محاسبه زمان باقی‌مونده
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const activeStage = stages[currentStage];
      const endDate = new Date(activeStage.endDate);
      const diff = endDate - now;

      if (diff <= 0) {
        setTimeLeft(t('game.ended'));
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      setTimeLeft(t('game.timeLeft', { days, hours, minutes }));
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 60000);

    return () => clearInterval(timer);
  }, [currentStage, t]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  };

  return (
    <section className="py-20 bg-gray-900/50">
      <div className="container mx-auto px-4">
        {/* عنوان بخش */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-transparent bg-clip-text">
              {t('game.title')}
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t('game.description')}
          </p>
        </motion.div>

        {/* نمایش مرحله فعلی */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12"
        >
          {/* کارت مرحله فعلی */}
          <motion.div
            variants={itemVariants}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 relative overflow-hidden group"
          >
            {/* پس‌زمینه گرادیانت متحرک */}
            <motion.div
              className={`absolute inset-0 bg-gradient-to-r ${stages[currentStage].color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
            />

            {/* نشانگر مرحله فعال */}
            <div className="absolute top-4 right-4">
              <div className="flex items-center space-x-2 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span>{t('game.active')}</span>
              </div>
            </div>

            {/* آیکون و نام مرحله */}
            <div className="flex items-center space-x-4 rtl:space-x-reverse mb-6">
              <div className={`p-4 rounded-xl bg-gradient-to-r ${stages[currentStage].color}`}>
                {stages[currentStage].icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">
                  {stages[currentStage].name}
                </h3>
                <p className="text-gray-400">{stages[currentStage].description}</p>
              </div>
            </div>

            {/* نوار پیشرفت */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>{t('game.progress')}</span>
                <span>{stages[currentStage].progress}%</span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${stages[currentStage].progress}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className={`h-full bg-gradient-to-r ${stages[currentStage].color}`}
                />
              </div>
            </div>

            {/* تایمر */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-900/50 rounded-xl p-4 text-center">
                <div className="text-sm text-gray-400 mb-1">{t('game.timeLeft')}</div>
                <div className="text-xl font-bold text-white">{timeLeft}</div>
              </div>
              <div className="bg-gray-900/50 rounded-xl p-4 text-center">
                <div className="text-sm text-gray-400 mb-1">{t('game.participants')}</div>
                <div className="text-xl font-bold text-white">2,847</div>
              </div>
            </div>
          </motion.div>

          {/* اطلاعات اضافی */}
          <motion.div
            variants={itemVariants}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700"
          >
            <h4 className="text-xl font-bold text-white mb-6">{t('game.details')}</h4>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-gray-700">
                <span className="text-gray-400">{t('game.startDate')}</span>
                <span className="text-white font-medium">{stages[currentStage].startDate}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-gray-700">
                <span className="text-gray-400">{t('game.endDate')}</span>
                <span className="text-white font-medium">{stages[currentStage].endDate}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-gray-700">
                <span className="text-gray-400">{t('game.totalPrize')}</span>
                <span className="text-white font-medium">50,000 LUSD</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-gray-700">
                <span className="text-gray-400">{t('game.minEntry')}</span>
                <span className="text-white font-medium">100 LUSD</span>
              </div>
            </div>

            <button className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all transform hover:scale-105">
              {t('game.joinNow')}
            </button>
          </motion.div>
        </motion.div>

        {/* لیست همه مراحل */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {stages.map((stage, index) => (
            <motion.div
              key={stage.id}
              variants={itemVariants}
              onClick={() => setCurrentStage(index)}
              className={`cursor-pointer bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 border transition-all ${
                currentStage === index 
                  ? 'border-yellow-500 bg-gray-800/80' 
                  : 'border-gray-700 hover:border-gray-600'
              }`}
            >
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${stage.color}`}>
                  {stage.icon}
                </div>
                <div className="flex-1">
                  <h5 className="text-white font-medium">{stage.name}</h5>
                  <div className="flex items-center text-xs text-gray-400">
                    {stage.status === 'completed' && (
                      <>
                        <BsCheckCircle className="text-green-400 mr-1" />
                        {t('game.completed')}
                      </>
                    )}
                    {stage.status === 'active' && (
                      <>
                        <span className="relative flex h-2 w-2 mr-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        {t('game.active')}
                      </>
                    )}
                    {stage.status === 'upcoming' && (
                      <>
                        <span className="w-2 h-2 bg-gray-500 rounded-full mr-2"></span>
                        {t('game.upcoming')}
                      </>
                    )}
                  </div>
                </div>
                <BsArrowRight className={`text-gray-400 transition-transform ${
                  currentStage === index ? 'translate-x-1 text-yellow-400' : ''
                }`} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default GameStage;