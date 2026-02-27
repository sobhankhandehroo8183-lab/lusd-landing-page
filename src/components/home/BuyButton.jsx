// src/components/home/BuyButton.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { useWallet } from '../../context/WalletContext';
import { 
  BsWallet2, 
  BsLightningCharge, 
  BsShieldCheck,
  BsCheck2,
  BsArrowRight,
  BsCashCoin,
  BsQrCode,
  BsCopy,
  BsCheck2Circle,
  BsExclamationTriangle
} from 'react-icons/bs';
import { FiAlertCircle } from 'react-icons/fi';
import { GiCrystalBall, GiDiamondTrophy } from 'react-icons/gi';

const BuyButton = () => {
  const { t } = useTranslation();
  const { account, isConnected, connectWallet, shortenAddress } = useWallet();
  
  const [step, setStep] = useState(1);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [prizeAddress, setPrizeAddress] = useState('');
  const [isSameAsWallet, setIsSameAsWallet] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  // پکیج‌های قابل خرید
  const packages = [
    {
      id: 1,
      name: t('buy.packages.starter.name'),
      tokens: 8,
      price: 99,
      icon: '⭐',
      color: 'from-blue-500 to-cyan-500',
      bonus: t('buy.packages.starter.bonus')
    },
    {
      id: 2,
      name: t('buy.packages.advanced.name'),
      tokens: 9,
      price: 199,
      icon: '💎',
      color: 'from-purple-500 to-pink-500',
      bonus: t('buy.packages.advanced.bonus')
    },
    {
      id: 3,
      name: t('buy.packages.elite.name'),
      tokens: 15,
      price: 299,
      icon: '👑',
      color: 'from-yellow-500 to-orange-500',
      bonus: t('buy.packages.elite.bonus')
    }
  ];

  // مراحل خرید
  const steps = [
    { id: 1, name: t('buy.steps.select'), icon: '📦' },
    { id: 2, name: t('buy.steps.address'), icon: '🏆' },
    { id: 3, name: t('buy.steps.confirm'), icon: '✅' }
  ];

  useEffect(() => {
    if (isSameAsWallet && account) {
      setPrizeAddress(account);
    } else if (!isSameAsWallet) {
      setPrizeAddress('');
    }
  }, [isSameAsWallet, account]);

  const handleBuy = async () => {
    if (!isConnected) {
      setError(t('buy.errors.connectFirst'));
      return;
    }

    if (!selectedPackage) {
      setError(t('buy.errors.selectPackage'));
      return;
    }

    if (!prizeAddress) {
      setError(t('buy.errors.enterAddress'));
      return;
    }

    setIsProcessing(true);
    setError('');

    // شبیه‌سازی خرید
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      // ریست پس از 3 ثانیه
      setTimeout(() => {
        setIsSuccess(false);
        setStep(1);
        setSelectedPackage(null);
      }, 3000);
    }, 2000);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* پس‌زمینه سینماتیک */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-yellow-900/20 to-gray-900">
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,215,0,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,215,0,0.3) 0%, transparent 50%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />
      </div>

      {/* ذرات سه‌بعدی */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-400/20 rounded-full blur-sm"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              scale: Math.random() * 2,
            }}
            animate={{
              y: [null, -100, 100, -100],
              x: [null, 100, -100, 100],
              scale: [null, Math.random() * 3, Math.random() * 2],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* عنوان سکشن */}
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
              <GiCrystalBall className="animate-pulse" />
              <span>⚡ {t('buy.finalStep')} ⚡</span>
            </span>
          </motion.div>

          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-transparent bg-clip-text bg-300% animate-gradient">
              {t('buy.completeTitle')}
            </span>
          </h2>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto">
            {t('buy.completeDescription')}
          </p>
        </motion.div>

        {/* وضعیت اتصال کیف پول */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="flex justify-center mb-8"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className={`flex items-center space-x-3 px-6 py-3 rounded-full ${
              isConnected 
                ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/50' 
                : 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/50'
            }`}
          >
            <div className={`w-3 h-3 rounded-full ${
              isConnected ? 'bg-green-500 animate-pulse' : 'bg-yellow-500 animate-pulse'
            }`} />
            <span className="text-white font-medium">
              {isConnected 
                ? `${t('wallet.connected')}: ${shortenAddress(account)}` 
                : t('wallet.disconnected')}
            </span>
            {!isConnected && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={connectWallet}
                className="ml-4 px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg text-sm font-semibold"
              >
                {t('wallet.connect')}
              </motion.button>
            )}
          </motion.div>
        </motion.div>

        {/* کارت اصلی خرید */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-3xl border border-gray-700 overflow-hidden shadow-2xl shadow-yellow-500/20">
            {/* پیشرفت مراحل */}
            <div className="p-8 border-b border-gray-700">
              <div className="flex justify-between items-center">
                {steps.map((s, index) => (
                  <div key={s.id} className="flex-1 relative">
                    {index < steps.length - 1 && (
                      <motion.div
                        className="absolute top-1/2 left-1/2 w-full h-0.5 bg-gray-700 -translate-y-1/2"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: step > s.id ? 1 : 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <motion.div
                          className="h-full bg-gradient-to-r from-yellow-500 to-yellow-600"
                          style={{ transformOrigin: 'left' }}
                        />
                      </motion.div>
                    )}
                    
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="relative z-10 flex flex-col items-center"
                    >
                      <motion.div
                        animate={{
                          scale: step >= s.id ? [1, 1.2, 1] : 1,
                        }}
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold ${
                          step >= s.id 
                            ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white' 
                            : 'bg-gray-700 text-gray-400'
                        }`}
                      >
                        {step > s.id ? '✓' : s.icon}
                      </motion.div>
                      <span className={`mt-2 text-sm ${
                        step >= s.id ? 'text-white' : 'text-gray-500'
                      }`}>
                        {s.name}
                      </span>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            {/* محتوای مرحله */}
            <div className="p-8">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 50, opacity: 0 }}
                  >
                    <h3 className="text-2xl font-bold text-white mb-6">{t('buy.steps.select')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {packages.map((pkg) => (
                        <motion.div
                          key={pkg.id}
                          whileHover={{ 
                            scale: 1.05,
                            boxShadow: '0 20px 40px rgba(255,215,0,0.3)',
                          }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedPackage(pkg.id)}
                          className={`relative cursor-pointer rounded-xl p-6 border-2 transition-all ${
                            selectedPackage === pkg.id
                              ? 'border-yellow-500 bg-yellow-500/20'
                              : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                          }`}
                        >
                          {pkg.id === 2 && (
                            <motion.div
                              animate={{ rotate: [0, 10, -10, 0] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="absolute -top-3 -right-3"
                            >
                              <span className="bg-yellow-500 text-xs px-2 py-1 rounded-full">
                                {t('buy.bestSeller')}
                              </span>
                            </motion.div>
                          )}
                          <div className={`text-4xl mb-3 bg-gradient-to-r ${pkg.color} w-16 h-16 rounded-xl flex items-center justify-center mx-auto`}>
                            {pkg.icon}
                          </div>
                          <h4 className="text-xl font-bold text-white mb-2 text-center">{pkg.name}</h4>
                          <div className="text-3xl font-bold text-white mb-2 text-center">${pkg.price}</div>
                          <div className="text-sm text-gray-400 mb-3 text-center">{pkg.tokens} {t('buy.tokens')}</div>
                          <div className="text-xs text-green-400 bg-green-500/20 px-2 py-1 rounded-full inline-block mx-auto">
                            {pkg.bonus}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 50, opacity: 0 }}
                  >
                    <h3 className="text-2xl font-bold text-white mb-6">{t('buy.steps.address')}</h3>
                    <p className="text-gray-400 mb-6">
                      {t('buy.prizeAddressDescription')}
                    </p>

                    <div className="space-y-6">
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          isSameAsWallet
                            ? 'border-yellow-500 bg-yellow-500/20'
                            : 'border-gray-700 hover:border-gray-600'
                        }`}
                        onClick={() => setIsSameAsWallet(true)}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                            isSameAsWallet ? 'border-yellow-500 bg-yellow-500' : 'border-gray-600'
                          }`}>
                            {isSameAsWallet && <BsCheck2 className="text-white" />}
                          </div>
                          <div>
                            <div className="text-white font-medium">{t('buy.sameAsWallet')}</div>
                            {account && (
                              <div className="text-sm text-gray-400 font-mono">{account}</div>
                            )}
                          </div>
                        </div>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          !isSameAsWallet
                            ? 'border-yellow-500 bg-yellow-500/20'
                            : 'border-gray-700 hover:border-gray-600'
                        }`}
                        onClick={() => setIsSameAsWallet(false)}
                      >
                        <div className="flex items-center space-x-3 mb-4">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                            !isSameAsWallet ? 'border-yellow-500 bg-yellow-500' : 'border-gray-600'
                          }`}>
                            {!isSameAsWallet && <BsCheck2 className="text-white" />}
                          </div>
                          <span className="text-white font-medium">{t('buy.differentWallet')}</span>
                        </div>

                        {!isSameAsWallet && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            <input
                              type="text"
                              value={prizeAddress}
                              onChange={(e) => setPrizeAddress(e.target.value)}
                              placeholder={t('buy.enterAddressPlaceholder')}
                              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
                            />
                            
                            {prizeAddress && (
                              <div className="flex items-center space-x-2 mt-2">
                                <button
                                  onClick={() => copyToClipboard(prizeAddress)}
                                  className="text-sm text-gray-400 hover:text-white flex items-center space-x-1"
                                >
                                  {copied ? <BsCheck2Circle className="text-green-400" /> : <BsCopy />}
                                  <span>{copied ? t('buy.copied') : t('buy.copy')}</span>
                                </button>
                                <button
                                  onClick={() => setShowQR(!showQR)}
                                  className="text-sm text-gray-400 hover:text-white flex items-center space-x-1"
                                >
                                  <BsQrCode />
                                  <span>QR</span>
                                </button>
                              </div>
                            )}
                          </motion.div>
                        )}
                      </motion.div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                  >
                    <h3 className="text-2xl font-bold text-white mb-6">{t('buy.steps.confirm')}</h3>
                    
                    <div className="bg-gray-900/50 rounded-xl p-6 mb-6">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center pb-2 border-b border-gray-700">
                          <span className="text-gray-400">{t('buy.package')}</span>
                          <span className="text-white font-bold">
                            {packages.find(p => p.id === selectedPackage)?.name}
                          </span>
                        </div>
                        <div className="flex justify-between items-center pb-2 border-b border-gray-700">
                          <span className="text-gray-400">{t('buy.tokens')}</span>
                          <span className="text-white font-bold">
                            {packages.find(p => p.id === selectedPackage)?.tokens} LUSD
                          </span>
                        </div>
                        <div className="flex justify-between items-center pb-2 border-b border-gray-700">
                          <span className="text-gray-400">{t('buy.price')}</span>
                          <span className="text-white font-bold text-xl">
                            ${packages.find(p => p.id === selectedPackage)?.price}
                          </span>
                        </div>
                        <div className="flex justify-between items-center pb-2 border-b border-gray-700">
                          <span className="text-gray-400">{t('buy.prizeAddress')}</span>
                          <span className="text-white font-mono text-sm">
                            {shortenAddress(prizeAddress)}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">{t('buy.bonus')}</span>
                          <span className="text-green-400 font-bold">
                            {packages.find(p => p.id === selectedPackage)?.bonus}
                          </span>
                        </div>
                      </div>
                    </div>

                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-red-500/20 border border-red-500 rounded-lg p-4 mb-6 flex items-center space-x-3"
                      >
                        <FiAlertCircle className="text-red-500 text-xl" />
                        <span className="text-red-400">{error}</span>
                      </motion.div>
                    )}

                    {isSuccess && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="bg-green-500/20 border border-green-500 rounded-lg p-6 mb-6 text-center"
                      >
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                          className="text-6xl mb-4"
                        >
                          🎉
                        </motion.div>
                        <h4 className="text-2xl font-bold text-green-400 mb-2">{t('buy.success')}</h4>
                        <p className="text-gray-300">{t('buy.successMessage')}</p>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* دکمه‌های ناوبری */}
              <div className="flex justify-between mt-8">
                {step > 1 && !isSuccess && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStep(step - 1)}
                    className="px-6 py-3 bg-gray-700 rounded-lg text-white font-semibold hover:bg-gray-600 transition"
                  >
                    ← {t('buy.back')}
                  </motion.button>
                )}
                
                {step < 3 && !isSuccess && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStep(step + 1)}
                    disabled={(step === 1 && !selectedPackage) || (step === 2 && !prizeAddress)}
                    className={`ml-auto px-8 py-3 rounded-lg text-white font-semibold flex items-center space-x-2 ${
                      (step === 1 && !selectedPackage) || (step === 2 && !prizeAddress)
                        ? 'bg-gray-600 cursor-not-allowed opacity-50'
                        : 'bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700'
                    }`}
                  >
                    <span>{t('buy.continue')}</span>
                    <BsArrowRight />
                  </motion.button>
                )}

                {step === 3 && !isSuccess && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleBuy}
                    disabled={isProcessing}
                    className={`ml-auto px-8 py-3 rounded-lg text-white font-semibold flex items-center space-x-2 ${
                      isProcessing
                        ? 'bg-gray-600 cursor-wait opacity-50'
                        : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700'
                    }`}
                  >
                    {isProcessing ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        />
                        <span>{t('buy.processing')}</span>
                      </>
                    ) : (
                      <>
                        <BsCashCoin />
                        <span>{t('buy.confirm')}</span>
                      </>
                    )}
                  </motion.button>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* بیمه امنیت */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-center gap-4 mt-8"
        >
          <div className="flex items-center space-x-2 text-gray-400">
            <BsShieldCheck className="text-green-400" />
            <span className="text-sm">{t('buy.secure')}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <BsLightningCharge className="text-yellow-400" />
            <span className="text-sm">{t('buy.instant')}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <GiDiamondTrophy className="text-yellow-400" />
            <span className="text-sm">{t('buy.guaranteed')}</span>
          </div>
        </motion.div>
      </div>

      {/* استایل سفارشی برای انیمیشن گرادیانت */}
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

export default BuyButton;