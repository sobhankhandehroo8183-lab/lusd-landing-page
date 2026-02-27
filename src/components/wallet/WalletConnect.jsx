// src/components/wallet/WalletConnect.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useWallet } from '../../context/WalletContext';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const WalletConnect = () => {
  const { t } = useTranslation();
  const { account, balance, connecting, error, connectWallet, disconnectWallet, shortenAddress, isConnected } = useWallet();
  const [isOpen, setIsOpen] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const [copied, setCopied] = useState(false);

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

  return (
    <div className="relative">
      {/* دکمه اصلی کیف پول */}
      <motion.button
        onClick={isConnected ? () => setIsOpen(!isOpen) : connectWallet}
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
                  <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                  </svg>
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