// src/components/wallet/WalletConnect.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useWallet } from '../../context/WalletContext';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import LUSDCoin from '../common/LUSDCoin';

const WalletConnect = () => {
  const { t } = useTranslation();
  const { account, balance, connecting, error, connectWallet, disconnectWallet, shortenAddress, isConnected } = useWallet();
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [walletInput, setWalletInput] = useState('');
  const [sparkles, setSparkles] = useState([]);
  const [copied, setCopied] = useState(false);
  const [inputError, setInputError] = useState('');

  useEffect(() => {
    const newSparkles = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 2,
    }));
    setSparkles(newSparkles);
  }, []);

  const copyAddress = () => {
    if (account) {
      navigator.clipboard.writeText(account);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleConnectClick = () => {
    if (isConnected) {
      setIsOpen(!isOpen);
    } else {
      setIsModalOpen(true);
    }
  };

  const handleModalSubmit = () => {
    if (!walletInput.trim()) {
      setInputError(t('wallet.error.enterWallet'));
      return;
    }
    
    if (!walletInput.startsWith('0x') || walletInput.length < 10) {
      setInputError(t('wallet.error.invalidAddress'));
      return;
    }

    // شبیه‌سازی اتصال موفق
    setTimeout(() => {
      setIsModalOpen(false);
      setWalletInput('');
      setInputError('');
      // اینجا می‌تونی از connectWallet واقعی استفاده کنی
    }, 500);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setWalletInput('');
    setInputError('');
  };

  // بستن مودال با Escape
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        handleModalClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isModalOpen]);

  return (
    <div className="relative">
      {/* دکمه اصلی کیف پول */}
      <motion.button
        onClick={handleConnectClick}
        disabled={connecting}
        className="group relative px-6 py-3 rounded-2xl bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 backdrop-blur-xl border-2 border-yellow-400/40 flex items-center space-x-2 rtl:space-x-reverse overflow-hidden"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        animate={{
          boxShadow: isConnected 
            ? '0 0 30px rgba(74, 222, 128, 0.3), inset 0 0 20px rgba(74, 222, 128, 0.2)'
            : '0 10px 20px rgba(0,0,0,0.2), inset 0 0 20px rgba(255,255,255,0.1)'
        }}
      >
        {/* افکت شیشه‌ای */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />

        {/* ذرات براق */}
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            className="absolute bg-white rounded-full"
            style={{
              width: sparkle.size,
              height: sparkle.size,
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              filter: 'blur(1px)',
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 2,
              delay: sparkle.delay,
              repeat: Infinity,
            }}
          />
        ))}

        {/* آیکون */}
        <svg className="w-5 h-5 text-yellow-400 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>

        {/* متن */}
        <span className="relative z-10 text-white font-medium">
          {isConnected ? shortenAddress(account) : (connecting ? t('wallet.connecting') : t('wallet.connect'))}
        </span>

        {/* اندیکاتور وضعیت */}
        <div className={`relative z-10 w-2 h-2 rounded-full ${
          isConnected ? 'bg-green-400 animate-pulse' : 'bg-yellow-400'
        }`} />

        {/* حلقه نورانی */}
        <motion.div
          className="absolute inset-0 border-2 border-yellow-400/60 rounded-2xl"
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.button>

      {/* مودال گرافیکی اتصال کیف پول */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] flex items-center justify-center p-4"
            style={{ backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
            onClick={handleModalClose}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-3xl border-2 border-yellow-400/30 p-8 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* آیکون کیف پول */}
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400/30 to-yellow-600/30 border-4 border-yellow-400/50 flex items-center justify-center">
                  <svg className="w-12 h-12 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
              </div>

              {/* عنوان */}
              <h3 className="text-2xl font-bold text-center text-white mb-2">
                {t('wallet.modal.title')}
              </h3>
              
              <p className="text-gray-400 text-center mb-6">
                {t('wallet.modal.description')}
              </p>

              {/* فیلد ورودی */}
              <div className="mb-4">
                <input
                  type="text"
                  value={walletInput}
                  onChange={(e) => {
                    setWalletInput(e.target.value);
                    setInputError('');
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && handleModalSubmit()}
                  placeholder={t('wallet.modal.placeholder')}
                  className="w-full px-4 py-3 bg-gray-700/50 border-2 border-yellow-400/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-all text-center"
                  dir="ltr"
                  autoFocus
                />
                
                {/* پیام خطا */}
                {inputError && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-2 text-center"
                  >
                    {inputError}
                  </motion.p>
                )}
              </div>

              {/* دکمه‌ها */}
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleModalSubmit}
                  className="flex-1 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl text-gray-900 font-bold flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{t('wallet.modal.confirm')}</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleModalClose}
                  className="flex-1 py-3 bg-gray-700 rounded-xl text-white font-bold flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>{t('wallet.modal.cancel')}</span>
                </motion.button>
              </div>

              {/* نکته امنیتی */}
              <p className="text-xs text-gray-500 text-center mt-4">
                <i className="fas fa-shield-alt mr-1"></i>
                {t('wallet.modal.security')}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* منوی جزئیات کیف پول */}
      <AnimatePresence>
        {isOpen && isConnected && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute top-full mt-2 right-0 z-50"
          >
            <div className="bg-black/40 backdrop-blur-xl rounded-3xl border-2 border-yellow-400/30 p-4 shadow-2xl min-w-[280px]">
              {/* آدرس کیف پول */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-yellow-400/70 text-sm">{t('wallet.address')}</span>
                <motion.button
                  onClick={copyAddress}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-yellow-400 hover:text-yellow-300"
                >
                  {copied ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                  )}
                </motion.button>
              </div>
              <div className="bg-black/30 rounded-xl p-3 mb-4 font-mono text-sm text-white border border-yellow-400/20">
                {account}
              </div>

              {/* موجودی */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-yellow-400/70 text-sm">{t('wallet.balance')}</span>
                <span className="text-white font-bold flex items-center">
                  <LUSDCoin size={14} className="mr-1" />
                  {balance} LUSD
                </span>
              </div>

              {/* دکمه قطع اتصال */}
              <motion.button
                onClick={disconnectWallet}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-400/30 text-red-400 font-medium flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>{t('wallet.disconnect')}</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* خطا */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full mt-2 right-0 bg-red-500/20 backdrop-blur-xl border border-red-500/30 text-red-400 text-sm rounded-xl p-3 min-w-[250px]"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WalletConnect;