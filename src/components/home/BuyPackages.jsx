// src/components/home/BuyPackages.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { 
  BsCoin, 
  BsLightningCharge, 
  BsShieldCheck,
  BsGraphUp,
  BsStar,
  BsFire,
  BsCheck2,
  BsPlay,
  BsPause,
  BsDash,
  BsPlus
} from 'react-icons/bs';
import { GiDiamondTrophy, GiCrown } from 'react-icons/gi';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const BuyPackages = () => {
  const { t } = useTranslation();
  const [selectedPackage, setSelectedPackage] = useState(1);
  const [hoveredPackage, setHoveredPackage] = useState(null);
  const [amount, setAmount] = useState(1);
  const [packageStates, setPackageStates] = useState([
    { id: 1, status: 'running', auto: true },
    { id: 2, status: 'paused', auto: false },
    { id: 3, status: 'running', auto: true },
  ]);
  
  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // پکیج‌های ویژه
  const packages = [
    {
      id: 1,
      name: t('buy.packages.starter.name'),
      tokens: 8,
      price: 99,
      discount: 0,
      popular: false,
      icon: <BsCoin className="text-4xl" />,
      color: 'from-blue-500 to-cyan-500',
      features: [
        t('buy.packages.starter.features.0'),
        t('buy.packages.starter.features.1'),
        t('buy.packages.starter.features.2'),
        t('buy.packages.starter.features.3')
      ],
      bonus: t('buy.packages.starter.bonus')
    },
    {
      id: 2,
      name: t('buy.packages.advanced.name'),
      tokens: 9,
      price: 199,
      discount: 15,
      popular: true,
      icon: <GiDiamondTrophy className="text-4xl" />,
      color: 'from-purple-500 to-pink-500',
      features: [
        t('buy.packages.advanced.features.0'),
        t('buy.packages.advanced.features.1'),
        t('buy.packages.advanced.features.2'),
        t('buy.packages.advanced.features.3'),
        t('buy.packages.advanced.features.4')
      ],
      bonus: t('buy.packages.advanced.bonus')
    },
    {
      id: 3,
      name: t('buy.packages.elite.name'),
      tokens: 15,
      price: 299,
      discount: 25,
      popular: false,
      icon: <GiCrown className="text-4xl" />,
      color: 'from-yellow-500 to-orange-500',
      features: [
        t('buy.packages.elite.features.0'),
        t('buy.packages.elite.features.1'),
        t('buy.packages.elite.features.2'),
        t('buy.packages.elite.features.3'),
        t('buy.packages.elite.features.4'),
        t('buy.packages.elite.features.5')
      ],
      bonus: t('buy.packages.elite.bonus')
    }
  ];

  const togglePackageStatus = (id) => {
    setPackageStates(prev => prev.map(pkg => 
      pkg.id === id 
        ? { ...pkg, status: pkg.status === 'running' ? 'paused' : 'running', auto: !pkg.auto }
        : pkg
    ));
  };

  const handleAmountChange = (value) => {
    const newAmount = parseInt(value) || 0;
    if (newAmount >= 1) {
      setAmount(newAmount);
    }
  };

  const incrementAmount = () => {
    setAmount(prev => prev + 1);
  };

  const decrementAmount = () => {
    if (amount > 1) {
      setAmount(prev => prev - 1);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12
      }
    }
  };

  const cardVariants = {
    initial: { scale: 1, y: 0 },
    hover: { 
      scale: 1.05, 
      y: -10,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 10
      }
    },
    tap: { scale: 0.98 }
  };

  return (
    <section id="buy-packages" className="py-20 bg-gradient-to-b from-gray-900 to-gray-950 relative overflow-hidden">
      {/* ذرات پس‌زمینه */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-yellow-400/20 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
            }}
            animate={{
              y: [null, -30, 30, -30],
              x: [null, 30, -30, 30],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: 'linear'
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* عنوان بخش */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 relative"
        >
          {/* برچسب ویژه */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <span className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-4 py-2 rounded-full text-sm font-semibold inline-flex items-center space-x-2 rtl:space-x-reverse">
              <BsFire className="animate-pulse" />
              <span>{t('buy.limitedOffer')}</span>
            </span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-transparent bg-clip-text bg-300%" style={{ backgroundSize: '300% 300%', animation: 'gradient 6s ease infinite' }}>
              {t('buy.title')}
            </span>
          </h2>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto">
            {t('buy.description')}
          </p>

          {/* آمار سریع */}
          <motion.div
            ref={statsRef}
            className="flex justify-center space-x-8 rtl:space-x-reverse mt-8"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-white">
                {statsInView && <CountUp start={0} end={15420} duration={2.5} separator="," />}
              </div>
              <div className="text-sm text-gray-400">{t('buy.stats.totalSold')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">
                {statsInView && <CountUp start={0} end={3.2} duration={2.5} decimals={1} suffix="M" />}
              </div>
              <div className="text-sm text-gray-400">{t('buy.stats.totalStaked')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">
                {statsInView && <CountUp start={0} end={892} duration={2.5} />}
              </div>
              <div className="text-sm text-gray-400">{t('buy.stats.holders')}</div>
            </div>
          </motion.div>
        </motion.div>

        {/* بخش خرید - با اینپوت اصلاح شده */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-4 text-center">
              {t('buy.custom')}
            </h3>
            
            {/* دکمه‌های پیش‌فرض 10/20/50 */}
            <div className="flex justify-center gap-3 mb-6">
              {[10, 20, 50].map((value) => (
                <motion.button
                  key={value}
                  onClick={() => setAmount(value)}
                  className={`px-6 py-2 rounded-lg font-bold transition-all ${
                    amount === value
                      ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900'
                      : 'bg-gray-700 text-white hover:bg-gray-600'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {value}
                </motion.button>
              ))}
            </div>

            {/* اینپوت با دکمه‌های + و - */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <motion.button
                onClick={decrementAmount}
                className="w-12 h-12 rounded-full bg-gray-700 text-white flex items-center justify-center text-xl hover:bg-gray-600 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                disabled={amount <= 1}
              >
                <BsDash />
              </motion.button>

              <div className="relative">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  className="w-32 h-16 text-center bg-gray-700 border-2 border-yellow-400/30 rounded-xl text-white text-2xl font-bold focus:outline-none focus:border-yellow-400 transition-all"
                  min="1"
                  dir="ltr"
                />
              </div>

              <motion.button
                onClick={incrementAmount}
                className="w-12 h-12 rounded-full bg-gray-700 text-white flex items-center justify-center text-xl hover:bg-gray-600 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <BsPlus />
              </motion.button>
            </div>

            {/* دکمه خرید */}
            <motion.button
              className="w-full py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl text-gray-900 font-bold text-lg flex items-center justify-center space-x-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{t('buy.button')} {amount} LUSD</span>
            </motion.button>
          </div>
        </div>

        {/* بخش رای‌گیری - مطابق کامنت ۵ */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-5 border border-gray-700">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
              <span className="w-1 h-5 bg-yellow-400 rounded-full"></span>
              {t('voting.title')}
            </h3>

            <div className="space-y-3">
              {/* گزینه ۸ نفره */}
              <div className="flex items-center justify-between p-3 bg-gray-700/30 rounded-xl border border-gray-600">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-yellow-500/20 text-yellow-400 flex items-center justify-center font-bold">
                    8
                  </span>
                  <span className="text-white text-sm">{t('voting.question', { num: 8 })}</span>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-green-500/20 text-green-400 rounded-lg text-xs font-medium border border-green-500/30">
                    {t('voting.continue')}
                  </button>
                  <button className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-lg text-xs font-medium border border-yellow-500/30">
                    {t('voting.stop')}
                  </button>
                </div>
              </div>

              {/* گزینه ۴ نفره */}
              <div className="flex items-center justify-between p-3 bg-gray-700/30 rounded-xl border border-gray-600">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-yellow-500/20 text-yellow-400 flex items-center justify-center font-bold">
                    4
                  </span>
                  <span className="text-white text-sm">{t('voting.question', { num: 4 })}</span>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-green-500/20 text-green-400 rounded-lg text-xs font-medium border border-green-500/30">
                    {t('voting.continue')}
                  </button>
                  <button className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-lg text-xs font-medium border border-yellow-500/30">
                    {t('voting.stop')}
                  </button>
                </div>
              </div>

              {/* گزینه ۲ نفره */}
              <div className="flex items-center justify-between p-3 bg-gray-700/30 rounded-xl border border-gray-600">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-yellow-500/20 text-yellow-400 flex items-center justify-center font-bold">
                    2
                  </span>
                  <span className="text-white text-sm">{t('voting.question', { num: 2 })}</span>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-green-500/20 text-green-400 rounded-lg text-xs font-medium border border-green-500/30">
                    {t('voting.continue')}
                  </button>
                  <button className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-lg text-xs font-medium border border-yellow-500/30">
                    {t('voting.stop')}
                  </button>
                </div>
              </div>
            </div>

            {/* متن توضیحی مرحله دوم */}
            <p className="text-xs text-gray-500 mt-3 text-center">
              {t('voting.phase2Desc')}
            </p>
          </div>
        </div>

        {/* پکیج‌های خرید */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12"
        >
          {packages.map((pkg, index) => {
            const pkgState = packageStates.find(p => p.id === pkg.id);
            const isHovered = hoveredPackage === pkg.id;
            
            return (
              <motion.div
                key={pkg.id}
                variants={itemVariants}
                custom={index}
                className="relative"
                onHoverStart={() => setHoveredPackage(pkg.id)}
                onHoverEnd={() => setHoveredPackage(null)}
              >
                {/* برچسب محبوب */}
                {pkg.popular && (
                  <motion.div
                    initial={{ rotate: -45, x: -50 }}
                    animate={{ rotate: -45, x: 0 }}
                    className="absolute -top-4 -left-4 z-20"
                  >
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-8 py-1 -rotate-45 font-bold text-sm shadow-lg">
                      {t('buy.mostPopular')}
                    </div>
                  </motion.div>
                )}

                {/* کارت اصلی */}
                <motion.div
                  variants={cardVariants}
                  initial="initial"
                  whileHover="hover"
                  whileTap="tap"
                  onClick={() => setSelectedPackage(pkg.id)}
                  className={`relative cursor-pointer rounded-2xl overflow-hidden transition-all ${
                    selectedPackage === pkg.id
                      ? 'ring-4 ring-yellow-500 ring-offset-4 ring-offset-gray-900'
                      : ''
                  }`}
                >
                  {/* پس‌زمینه گرادیانت متحرک */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${pkg.color} opacity-10`}
                    animate={{
                      scale: isHovered ? 1.2 : 1,
                      rotate: isHovered ? 5 : 0,
                    }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* محتوای کارت */}
                  <div className="relative bg-gray-800/90 backdrop-blur-sm p-8 border border-gray-700 h-full">
                    {/* آیکون و وضعیت خودکار */}
                    <div className="flex justify-between items-start mb-6">
                      <motion.div
                        animate={{
                          rotate: isHovered ? 360 : 0,
                          scale: isHovered ? 1.2 : 1,
                        }}
                        transition={{ duration: 0.5 }}
                        className={`p-4 rounded-xl bg-gradient-to-r ${pkg.color} shadow-lg`}
                      >
                        {pkg.icon}
                      </motion.div>
                      
                      {/* دکمه ادامه/توقف */}
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePackageStatus(pkg.id);
                        }}
                        className={`p-3 rounded-lg transition-all ${
                          pkgState.status === 'running'
                            ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                            : 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30'
                        }`}
                      >
                        {pkgState.status === 'running' ? <BsPlay size={20} /> : <BsPause size={20} />}
                      </motion.button>
                    </div>

                    {/* نام و قیمت */}
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                      <div className="flex items-baseline space-x-2 rtl:space-x-reverse">
                        <span className="text-4xl font-bold text-white">${pkg.price}</span>
                        {pkg.discount > 0 && (
                          <>
                            <span className="text-lg text-gray-500 line-through">
                              ${Math.round(pkg.price * (1 + pkg.discount/100))}
                            </span>
                            <span className="text-sm bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
                              -{pkg.discount}%
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* ویژگی‌ها */}
                    <ul className="space-y-3 mb-6">
                      {pkg.features.map((feature, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center space-x-2 rtl:space-x-reverse text-gray-300"
                        >
                          <BsCheck2 className="text-green-400 flex-shrink-0" />
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* جایزه ویژه */}
                    <motion.div
                      animate={{
                        scale: [1, 1.02, 1],
                        boxShadow: ['0 0 0 rgba(255,215,0,0)', '0 0 20px rgba(255,215,0,0.3)', '0 0 0 rgba(255,215,0,0)']
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 rounded-lg p-3 mb-6 border border-yellow-500/30"
                    >
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <BsStar className="text-yellow-400" />
                        <span className="text-sm font-semibold text-white">{t('buy.bonus')}: {pkg.bonus}</span>
                      </div>
                    </motion.div>

                    {/* دکمه خرید */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r ${pkg.color} relative overflow-hidden group`}
                    >
                      <span className="relative z-10 flex items-center justify-center space-x-2 rtl:space-x-reverse">
                        <BsLightningCharge className="group-hover:animate-pulse" />
                        <span>{t('buy.buyButton')} {pkg.tokens} {t('buy.tokens')}</span>
                      </span>
                      <motion.div
                        className="absolute inset-0 bg-white/20"
                        initial={{ x: '-100%' }}
                        whileHover={{ x: '100%' }}
                        transition={{ duration: 0.5 }}
                      />
                    </motion.button>

                    {/* نشان خودکار بودن */}
                    {pkgState.auto && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-4 right-4"
                      >
                        <div className="flex items-center space-x-1 bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full text-xs">
                          <BsLightningCharge className="animate-pulse" />
                          <span>AUTO</span>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* بخش کنترل خودکار */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 mt-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <div className="p-3 bg-yellow-500/20 rounded-xl">
                <BsLightningCharge className="text-2xl text-yellow-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold">{t('buy.autoMode.title')}</h4>
                <p className="text-sm text-gray-400">{t('buy.autoMode.description')}</p>
              </div>
            </div>
            
            <div className="flex space-x-4 rtl:space-x-reverse">
              {packageStates.map((pkg, index) => (
                <motion.div
                  key={pkg.id}
                  whileHover={{ scale: 1.05 }}
                  className={`px-4 py-2 rounded-lg flex items-center space-x-2 rtl:space-x-reverse ${
                    pkg.status === 'running'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}
                >
                  <span>{t('buy.pack')} {index + 1}</span>
                  {pkg.status === 'running' ? <BsPlay size={14} /> : <BsPause size={14} />}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BuyPackages;