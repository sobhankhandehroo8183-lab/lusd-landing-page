// src/components/home/ActiveParticipants.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { 
  BsTrophy, 
  BsWallet2, 
  BsCoin, 
  BsGraphUp,
  BsFire,
  BsLightningCharge,
  BsStar,
  BsStarFill,
  BsStarHalf,
  BsCheck2Circle,
  BsCup,
  BsAward
} from 'react-icons/bs';
import { GiCrown, GiKing, GiQueenCrown, GiDiamondTrophy, GiGoldScarab, GiMedal } from 'react-icons/gi';
import { FaEthereum } from 'react-icons/fa';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const ActiveParticipants = () => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredUser, setHoveredUser] = useState(null);
  const [timeFrame, setTimeFrame] = useState('all');
  
  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // داده‌های شرکت‌کنندگان
  const participants = [
    {
      id: 1,
      wallet: '0x71C...F3E2',
      ens: 'crypto.eth',
      totalTokens: 152,
      totalValue: 42500,
      packages: {
        starter: 8,
        advanced: 6,
        elite: 4
      },
      rank: 1,
      streak: 45,
      joined: '2026-01-15',
      lastActive: '2026-02-27',
      achievements: ['early_bird', 'whale', 'vip'],
      level: 99,
      xp: 15200,
      referrals: 12
    },
    {
      id: 2,
      wallet: '0x8bD...A1C4',
      ens: 'whale.eth',
      totalTokens: 98,
      totalValue: 27400,
      packages: {
        starter: 5,
        advanced: 4,
        elite: 3
      },
      rank: 2,
      streak: 32,
      joined: '2026-01-20',
      lastActive: '2026-02-27',
      achievements: ['whale', 'vip'],
      level: 75,
      xp: 9800,
      referrals: 8
    },
    {
      id: 3,
      wallet: '0x9eF...B2D5',
      ens: 'diamond.eth',
      totalTokens: 87,
      totalValue: 24300,
      packages: {
        starter: 7,
        advanced: 3,
        elite: 2
      },
      rank: 3,
      streak: 28,
      joined: '2026-01-25',
      lastActive: '2026-02-26',
      achievements: ['early_bird'],
      level: 65,
      xp: 8700,
      referrals: 5
    },
    {
      id: 4,
      wallet: '0x2aC...E7F8',
      ens: 'investor.eth',
      totalTokens: 76,
      totalValue: 21200,
      packages: {
        starter: 10,
        advanced: 2,
        elite: 1
      },
      rank: 4,
      streak: 25,
      joined: '2026-01-28',
      lastActive: '2026-02-26',
      achievements: [],
      level: 58,
      xp: 7600,
      referrals: 3
    },
    {
      id: 5,
      wallet: '0x3dF...C9G1',
      ens: 'trader.eth',
      totalTokens: 65,
      totalValue: 18100,
      packages: {
        starter: 9,
        advanced: 1,
        elite: 1
      },
      rank: 5,
      streak: 22,
      joined: '2026-01-30',
      lastActive: '2026-02-25',
      achievements: [],
      level: 52,
      xp: 6500,
      referrals: 2
    },
    {
      id: 6,
      wallet: '0x4eG...D1H2',
      ens: 'player.eth',
      totalTokens: 54,
      totalValue: 15100,
      packages: {
        starter: 8,
        advanced: 2,
        elite: 0
      },
      rank: 6,
      streak: 18,
      joined: '2026-02-01',
      lastActive: '2026-02-25',
      achievements: [],
      level: 45,
      xp: 5400,
      referrals: 1
    },
    {
      id: 7,
      wallet: '0x5fH...E2I3',
      ens: 'newbie.eth',
      totalTokens: 42,
      totalValue: 11700,
      packages: {
        starter: 6,
        advanced: 1,
        elite: 0
      },
      rank: 7,
      streak: 12,
      joined: '2026-02-05',
      lastActive: '2026-02-24',
      achievements: [],
      level: 38,
      xp: 4200,
      referrals: 0
    },
    {
      id: 8,
      wallet: '0x6gI...F3J4',
      ens: 'rookie.eth',
      totalTokens: 35,
      totalValue: 9800,
      packages: {
        starter: 5,
        advanced: 0,
        elite: 0
      },
      rank: 8,
      streak: 8,
      joined: '2026-02-10',
      lastActive: '2026-02-24',
      achievements: [],
      level: 31,
      xp: 3500,
      referrals: 0
    }
  ];

  // آمار کلی
  const stats = {
    totalParticipants: 8923,
    totalTokens: 284500,
    totalValue: 79500000,
    avgPerUser: 31.9,
    activeToday: 1245,
    topHolder: '0x71C...F3E2',
    topAmount: 152,
    newToday: 89
  };

  const getRankIcon = (rank) => {
    switch(rank) {
      case 1:
        return <GiCrown className="text-yellow-400 text-3xl" />;
      case 2:
        return <GiKing className="text-gray-400 text-3xl" />;
      case 3:
        return <GiQueenCrown className="text-orange-400 text-3xl" />;
      default:
        return <GiMedal className="text-yellow-400 text-2xl" />;
    }
  };

  const getLevelColor = (level) => {
    if (level >= 90) return 'from-red-500 to-yellow-500';
    if (level >= 70) return 'from-yellow-500 to-yellow-600';
    if (level >= 50) return 'from-blue-500 to-cyan-500';
    if (level >= 30) return 'from-green-500 to-emerald-500';
    return 'from-gray-500 to-gray-600';
  };

  const getAchievementIcon = (achievement) => {
    switch(achievement) {
      case 'early_bird':
        return <BsStarFill className="text-yellow-400" title={t('achievements.earlyBird')} />;
      case 'whale':
        return <GiDiamondTrophy className="text-yellow-400" title={t('achievements.whale')} />;
      case 'vip':
        return <GiCrown className="text-yellow-400" title={t('achievements.vip')} />;
      default:
        return null;
    }
  };

  const filteredParticipants = participants.filter(p => {
    if (selectedCategory === 'whales') return p.totalTokens >= 100;
    if (selectedCategory === 'active') return p.streak >= 30;
    if (selectedCategory === 'new') {
      const joinDate = new Date(p.joined);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return joinDate >= weekAgo;
    }
    return true;
  });

  return (
    <section className="py-20 relative overflow-hidden">
      {/* پس‌زمینه پیشرفته */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-yellow-900/20 to-gray-900">
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(255,215,0,0.3) 0%, transparent 40%), radial-gradient(circle at 70% 60%, rgba(255,215,0,0.3) 0%, transparent 40%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />
      </div>

      {/* ذرات جایزه */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              rotate: Math.random() * 360,
            }}
            animate={{
              y: [null, -50, 50, -50],
              rotate: [null, 180, 360],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {i % 3 === 0 ? '🏆' : i % 3 === 1 ? '💎' : '⭐'}
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* عنوان بخش */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 5, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <span className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-6 py-3 rounded-full text-lg font-bold inline-flex items-center space-x-2 shadow-lg shadow-yellow-500/50">
              <BsTrophy className="animate-pulse" />
              <span>👑 {t('hallOfFame.title')}</span>
            </span>
          </motion.div>

          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-transparent bg-clip-text bg-300% animate-gradient">
              {t('hallOfFame.title')}
            </span>
          </h2>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto">
            {t('hallOfFame.description')}
          </p>
        </motion.div>

        {/* آمار کلی */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: t('stats.totalParticipants'), value: stats.totalParticipants, icon: '👥', suffix: '' },
            { label: t('stats.totalTokens'), value: stats.totalTokens, icon: '🪙', suffix: '', prefix: '' },
            { label: t('stats.activeToday'), value: stats.activeToday, icon: '⚡', suffix: '' },
            { label: t('stats.avgPerUser'), value: stats.avgPerUser, icon: '📊', suffix: '', prefix: '', decimals: 1 }
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-700 hover:border-yellow-500 transition-all"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-white mb-1">
                {statsInView && (
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2.5}
                    separator=","
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                    decimals={stat.decimals || 0}
                  />
                )}
              </div>
              <div className="text-xs text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* فیلترها */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-4 mb-8"
        >
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {t('hallOfFame.all')}
          </button>
          <button
            onClick={() => setSelectedCategory('whales')}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              selectedCategory === 'whales'
                ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            🐋 {t('stats.whales')}
          </button>
          <button
            onClick={() => setSelectedCategory('active')}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              selectedCategory === 'active'
                ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            ⚡ {t('stats.mostActive')}
          </button>
          <button
            onClick={() => setSelectedCategory('new')}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              selectedCategory === 'new'
                ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            🌟 {t('stats.newThisWeek')}
          </button>
        </motion.div>

        {/* جدول رتبه‌بندی */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 overflow-hidden"
        >
          {/* هدر */}
          <div className="grid grid-cols-12 gap-4 p-4 bg-gradient-to-r from-yellow-900/50 to-orange-900/50 border-b border-gray-700 text-sm font-medium text-gray-300">
            <div className="col-span-1">{t('hallOfFame.rank')}</div>
            <div className="col-span-3">{t('hallOfFame.participant')}</div>
            <div className="col-span-2 text-center">{t('hallOfFame.level')}</div>
            <div className="col-span-2 text-center">{t('hallOfFame.tokens')}</div>
            <div className="col-span-2 text-center">{t('hallOfFame.packages')}</div>
            <div className="col-span-2 text-right">{t('hallOfFame.achievements')}</div>
          </div>

          {/* ردیف‌ها */}
          <AnimatePresence>
            {filteredParticipants.map((user, index) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                onHoverStart={() => setHoveredUser(user.id)}
                onHoverEnd={() => setHoveredUser(null)}
                className="grid grid-cols-12 gap-4 p-4 border-b border-gray-700/50 hover:bg-yellow-500/10 transition-all cursor-pointer relative overflow-hidden"
              >
                {/* نوار پیشرفت سطح در هاور */}
                <AnimatePresence>
                  {hoveredUser === user.id && (
                    <motion.div
                      initial={{ x: '-100%' }}
                      animate={{ x: 0 }}
                      exit={{ x: '100%' }}
                      className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 via-yellow-500/5 to-orange-500/0"
                    />
                  )}
                </AnimatePresence>

                {/* رتبه */}
                <div className="col-span-1 flex items-center">
                  {getRankIcon(user.rank)}
                  <span className="ml-2 text-white font-bold">#{user.rank}</span>
                </div>

                {/* اطلاعات کاربر */}
                <div className="col-span-3 flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 flex items-center justify-center text-white font-bold">
                    {user.ens.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-white font-medium">{user.ens}</span>
                      {user.achievements.map((ach, i) => (
                        <span key={i} className="text-sm">
                          {getAchievementIcon(ach)}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-gray-400">
                      <BsWallet2 className="text-yellow-400" size={10} />
                      <span>{user.wallet}</span>
                    </div>
                  </div>
                </div>

                {/* سطح */}
                <div className="col-span-2 flex flex-col items-center justify-center">
                  <div className="flex items-center space-x-1 mb-1">
                    <BsGraphUp className="text-yellow-400" />
                    <span className="text-white font-bold">{user.level}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-1.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(user.xp % 100)}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`h-full rounded-full bg-gradient-to-r ${getLevelColor(user.level)}`}
                    />
                  </div>
                </div>

                {/* تعداد توکن */}
                <div className="col-span-2 flex flex-col items-center justify-center">
                  <div className="flex items-center space-x-1">
                    <BsCoin className="text-yellow-400" />
                    <span className="text-white font-bold text-lg">{user.totalTokens}</span>
                  </div>
                  <span className="text-xs text-gray-400">${user.totalValue.toLocaleString()}</span>
                </div>

                {/* پکیج‌ها */}
                <div className="col-span-2 flex items-center justify-center space-x-2">
                  <div className="flex -space-x-2">
                    {user.packages.starter > 0 && (
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center text-xs text-blue-400 font-bold">
                        S
                      </div>
                    )}
                    {user.packages.advanced > 0 && (
                      <div className="w-8 h-8 rounded-full bg-purple-500/20 border-2 border-purple-500 flex items-center justify-center text-xs text-purple-400 font-bold">
                        A
                      </div>
                    )}
                    {user.packages.elite > 0 && (
                      <div className="w-8 h-8 rounded-full bg-yellow-500/20 border-2 border-yellow-500 flex items-center justify-center text-xs text-yellow-400 font-bold">
                        E
                      </div>
                    )}
                  </div>
                  <div className="text-xs text-gray-400">
                    {user.packages.starter + user.packages.advanced + user.packages.elite} total
                  </div>
                </div>

                {/* دستاوردها و استریک */}
                <div className="col-span-2 flex items-center justify-end space-x-3">
                  <div className="flex items-center space-x-1">
                    <BsFire className="text-orange-400" />
                    <span className="text-sm text-white">{user.streak}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <BsLightningCharge className="text-yellow-400" />
                    <span className="text-sm text-white">{user.referrals}</span>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* کارت قهرمان */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* بیشترین توکن */}
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/30 text-center"
          >
            <GiDiamondTrophy className="text-5xl text-yellow-400 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-300 mb-2">{t('hallOfFame.topHolder')}</h3>
            <p className="text-2xl font-bold text-white mb-1">{stats.topAmount} {t('hallOfFame.tokens')}</p>
            <p className="text-sm text-gray-400">{stats.topHolder}</p>
          </motion.div>

          {/* بیشترین استریک */}
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/30 text-center"
          >
            <BsFire className="text-5xl text-orange-400 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-300 mb-2">{t('hallOfFame.longestStreak')}</h3>
            <p className="text-2xl font-bold text-white mb-1">45 {t('hallOfFame.days')}</p>
            <p className="text-sm text-gray-400">crypto.eth</p>
          </motion.div>

          {/* بیشترین ریفرال */}
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/30 text-center"
          >
            <BsAward className="text-5xl text-yellow-400 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-300 mb-2">{t('hallOfFame.topReferrer')}</h3>
            <p className="text-2xl font-bold text-white mb-1">12 {t('hallOfFame.referrals')}</p>
            <p className="text-sm text-gray-400">crypto.eth</p>
          </motion.div>
        </motion.div>
      </div>

      {/* استایل سفارشی */}
      <style jsx="true">{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 300% 300%;
          animation: gradient 6s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default ActiveParticipants;