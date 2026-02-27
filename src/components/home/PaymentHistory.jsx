// src/components/home/PaymentHistory.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { 
  BsClockHistory, 
  BsWallet2, 
  BsCoin, 
  BsCheck2Circle,
  BsSearch,
  BsFilter,
  BsArrowDownUp,
  BsDownload,
  BsEnvelope,
  BsSend,
  BsCheck2,
  BsCopy,
  BsCheckCircle,
  BsEye,
  BsEyeSlash
} from 'react-icons/bs';
import { FiExternalLink } from 'react-icons/fi';
import { GiQueenCrown, GiKing, GiCrown } from 'react-icons/gi';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const PaymentHistory = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showFilters, setShowFilters] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // آمار کلی
  const stats = {
    totalTransactions: 15420,
    totalVolume: 2845000,
    uniqueWallets: 8923,
    averagePurchase: 184.5
  };

  // داده‌های تراکنش‌ها
  const transactions = [
    {
      id: 1,
      wallet: '0x71C...F3E2',
      amount: 8,
      value: 99,
      date: '2026-02-27T10:30:00',
      status: 'completed',
      type: t('buy.packages.starter.name'),
      bonus: t('buy.packages.starter.bonus'),
      hash: '0x8a4...b3f2'
    },
    {
      id: 2,
      wallet: '0x8bD...A1C4',
      amount: 9,
      value: 199,
      date: '2026-02-27T09:15:00',
      status: 'completed',
      type: t('buy.packages.advanced.name'),
      bonus: t('buy.packages.advanced.bonus'),
      hash: '0x3c9...d7e1'
    },
    {
      id: 3,
      wallet: '0x9eF...B2D5',
      amount: 15,
      value: 299,
      date: '2026-02-27T08:45:00',
      status: 'completed',
      type: t('buy.packages.elite.name'),
      bonus: t('buy.packages.elite.bonus'),
      hash: '0x5f2...a8c4'
    },
    {
      id: 4,
      wallet: '0x2aC...E7F8',
      amount: 8,
      value: 99,
      date: '2026-02-26T23:20:00',
      status: 'completed',
      type: t('buy.packages.starter.name'),
      bonus: t('buy.packages.starter.bonus'),
      hash: '0x1b6...d9e3'
    },
    {
      id: 5,
      wallet: '0x3dF...C9G1',
      amount: 9,
      value: 199,
      date: '2026-02-26T22:10:00',
      status: 'completed',
      type: t('buy.packages.advanced.name'),
      bonus: t('buy.packages.advanced.bonus'),
      hash: '0x7a3...f4b2'
    },
    {
      id: 6,
      wallet: '0x4eG...D1H2',
      amount: 15,
      value: 299,
      date: '2026-02-26T21:05:00',
      status: 'completed',
      type: t('buy.packages.elite.name'),
      bonus: t('buy.packages.elite.bonus'),
      hash: '0x9c5...e2a7'
    },
    {
      id: 7,
      wallet: '0x5fH...E2I3',
      amount: 8,
      value: 99,
      date: '2026-02-26T20:30:00',
      status: 'completed',
      type: t('buy.packages.starter.name'),
      bonus: t('buy.packages.starter.bonus'),
      hash: '0x2d8...f5c1'
    },
    {
      id: 8,
      wallet: '0x6gI...F3J4',
      amount: 9,
      value: 199,
      date: '2026-02-26T19:15:00',
      status: 'completed',
      type: t('buy.packages.advanced.name'),
      bonus: t('buy.packages.advanced.bonus'),
      hash: '0x4e1...g6d2'
    },
    {
      id: 9,
      wallet: '0x7hJ...G4K5',
      amount: 15,
      value: 299,
      date: '2026-02-26T18:00:00',
      status: 'completed',
      type: t('buy.packages.elite.name'),
      bonus: t('buy.packages.elite.bonus'),
      hash: '0x6f3...h7e3'
    },
    {
      id: 10,
      wallet: '0x8iK...H5L6',
      amount: 8,
      value: 99,
      date: '2026-02-26T17:45:00',
      status: 'completed',
      type: t('buy.packages.starter.name'),
      bonus: t('buy.packages.starter.bonus'),
      hash: '0x8g4...i8f4'
    }
  ];

  // فیلتر کردن بر اساس دوره
  const getFilteredTransactions = () => {
    let filtered = [...transactions];
    
    if (selectedPeriod !== 'all') {
      const now = new Date();
      const periods = {
        today: new Date(now.setHours(0, 0, 0, 0)),
        week: new Date(now.setDate(now.getDate() - 7)),
        month: new Date(now.setMonth(now.getMonth() - 1))
      };
      
      filtered = filtered.filter(t => new Date(t.date) >= periods[selectedPeriod]);
    }

    if (searchTerm) {
      filtered = filtered.filter(t => 
        t.wallet.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.hash.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // مرتب‌سازی
    filtered.sort((a, b) => {
      if (sortBy === 'date') {
        return sortOrder === 'desc' 
          ? new Date(b.date) - new Date(a.date)
          : new Date(a.date) - new Date(b.date);
      } else if (sortBy === 'amount') {
        return sortOrder === 'desc' 
          ? b.amount - a.amount
          : a.amount - b.amount;
      } else if (sortBy === 'value') {
        return sortOrder === 'desc' 
          ? b.value - a.value
          : a.value - b.value;
      }
      return 0;
    });

    return filtered;
  };

  const filteredTransactions = getFilteredTransactions();
  const displayedTransactions = showAll ? filteredTransactions : filteredTransactions.slice(0, 5);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedAddress(id);
    setTimeout(() => setCopiedAddress(null), 2000);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));

    if (hours < 24) {
      if (hours < 1) {
        return t('payment.minutesAgo', { minutes });
      }
      return t('payment.hoursAgo', { hours });
    }
    
    return date.toLocaleDateString(t('locale'), { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getRankIcon = (index) => {
    if (index === 0) return <GiCrown className="text-yellow-400 text-xl" />;
    if (index === 1) return <GiKing className="text-gray-400 text-xl" />;
    if (index === 2) return <GiQueenCrown className="text-orange-400 text-xl" />;
    return null;
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* پس‌زمینه مدرن */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-yellow-900/10 to-gray-900">
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fillRule="evenodd"%3E%3Cg fill="%239C92AC" fillOpacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }}
        />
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
              <BsClockHistory className="animate-pulse" />
              <span>📊 {t('payment.liveTransactions')}</span>
            </span>
          </motion.div>

          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-transparent bg-clip-text bg-300% animate-gradient">
              {t('payment.title')}
            </span>
          </h2>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto">
            {t('payment.description')}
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
            { label: t('payment.stats.totalTransactions'), value: stats.totalTransactions, icon: '📊', suffix: '' },
            { label: t('payment.stats.totalVolume'), value: stats.totalVolume, icon: '💰', prefix: '$', suffix: '' },
            { label: t('payment.stats.uniqueWallets'), value: stats.uniqueWallets, icon: '👛', suffix: '' },
            { label: t('payment.stats.averagePurchase'), value: stats.averagePurchase, icon: '📈', prefix: '$', suffix: '' }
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
                  />
                )}
              </div>
              <div className="text-xs text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* فیلترها و جستجو */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 mb-6 border border-gray-700"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setSelectedPeriod('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  selectedPeriod === 'all'
                    ? 'bg-yellow-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {t('payment.filters.all')}
              </button>
              <button
                onClick={() => setSelectedPeriod('today')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  selectedPeriod === 'today'
                    ? 'bg-yellow-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {t('payment.filters.today')}
              </button>
              <button
                onClick={() => setSelectedPeriod('week')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  selectedPeriod === 'week'
                    ? 'bg-yellow-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {t('payment.filters.week')}
              </button>
              <button
                onClick={() => setSelectedPeriod('month')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  selectedPeriod === 'month'
                    ? 'bg-yellow-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {t('payment.filters.month')}
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <div className="relative">
                <BsSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={t('payment.searchPlaceholder')}
                  className="pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 w-64"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowFilters(!showFilters)}
                className="p-2 bg-gray-700 rounded-lg text-gray-300 hover:bg-gray-600"
              >
                <BsFilter size={20} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
                className="p-2 bg-gray-700 rounded-lg text-gray-300 hover:bg-gray-600"
              >
                <BsArrowDownUp size={20} />
              </motion.button>
            </div>
          </div>

          {/* فیلترهای اضافی */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mt-4 pt-4 border-t border-gray-700"
              >
                <div className="flex flex-wrap gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">{t('payment.sortBy')}</label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-yellow-500"
                    >
                      <option value="date">{t('payment.sort.date')}</option>
                      <option value="amount">{t('payment.sort.amount')}</option>
                      <option value="value">{t('payment.sort.value')}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">{t('payment.packageType')}</label>
                    <select className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-yellow-500">
                      <option value="all">{t('payment.filters.all')}</option>
                      <option value="starter">{t('buy.packages.starter.name')}</option>
                      <option value="advanced">{t('buy.packages.advanced.name')}</option>
                      <option value="elite">{t('buy.packages.elite.name')}</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* لیست تراکنش‌ها */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 overflow-hidden"
        >
          {/* هدر جدول */}
          <div className="grid grid-cols-12 gap-4 p-4 bg-gray-900/50 border-b border-gray-700 text-sm font-medium text-gray-400">
            <div className="col-span-1">#</div>
            <div className="col-span-3">{t('payment.table.wallet')}</div>
            <div className="col-span-2">{t('payment.table.package')}</div>
            <div className="col-span-1 text-center">{t('payment.table.tokens')}</div>
            <div className="col-span-1 text-center">{t('payment.table.value')}</div>
            <div className="col-span-2 text-center">{t('payment.table.bonus')}</div>
            <div className="col-span-2 text-right">{t('payment.table.time')}</div>
          </div>

          {/* ردیف‌های تراکنش */}
          <AnimatePresence>
            {displayedTransactions.map((tx, index) => (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ backgroundColor: 'rgba(255,215,0,0.1)' }}
                onClick={() => setSelectedTransaction(tx)}
                className="grid grid-cols-12 gap-4 p-4 border-b border-gray-700/50 cursor-pointer hover:border-yellow-500/50 transition-all"
              >
                <div className="col-span-1 flex items-center">
                  {getRankIcon(index) || <span className="text-gray-500">{index + 1}</span>}
                </div>
                <div className="col-span-3 flex items-center space-x-2">
                  <BsWallet2 className="text-yellow-400" />
                  <span className="text-white font-mono text-sm">{tx.wallet}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      copyToClipboard(tx.wallet, tx.id);
                    }}
                    className="text-gray-500 hover:text-white"
                  >
                    {copiedAddress === tx.id ? (
                      <BsCheckCircle className="text-green-400" />
                    ) : (
                      <BsCopy size={14} />
                    )}
                  </button>
                </div>
                <div className="col-span-2 flex items-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    tx.type.includes(t('buy.packages.starter.name')) ? 'bg-blue-500/20 text-blue-400' :
                    tx.type.includes(t('buy.packages.advanced.name')) ? 'bg-purple-500/20 text-purple-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {tx.type}
                  </span>
                </div>
                <div className="col-span-1 flex items-center justify-center">
                  <span className="text-white font-bold">{tx.amount}</span>
                  <BsCoin className="text-yellow-400 ml-1" size={12} />
                </div>
                <div className="col-span-1 flex items-center justify-center">
                  <span className="text-white">${tx.value}</span>
                </div>
                <div className="col-span-2 flex items-center justify-center">
                  <span className="text-xs text-green-400 bg-green-500/20 px-2 py-1 rounded-full">
                    {tx.bonus}
                  </span>
                </div>
                <div className="col-span-2 flex items-center justify-end space-x-2">
                  <span className="text-sm text-gray-400">{formatDate(tx.date)}</span>
                  <a
                    href={`https://etherscan.io/tx/${tx.hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-gray-500 hover:text-yellow-400"
                  >
                    <FiExternalLink />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* دکمه نمایش بیشتر */}
          {filteredTransactions.length > 5 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-4 text-center"
            >
              <button
                onClick={() => setShowAll(!showAll)}
                className="px-6 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg text-white font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all"
              >
                {showAll ? t('payment.showLess') : t('payment.viewAll', { count: filteredTransactions.length })}
              </button>
            </motion.div>
          )}
        </motion.div>

        {/* بخش ایمیل و نوتیفیکیشن */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* باکس اشتراک ایمیل */}
          <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/30">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-yellow-500/20 rounded-xl">
                <BsEnvelope className="text-3xl text-yellow-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">{t('payment.email.title')}</h3>
                <p className="text-gray-400 text-sm mb-4">
                  {t('payment.email.description')}
                </p>
                
                {!isSubscribed ? (
                  <div className="flex space-x-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('payment.email.placeholder')}
                      className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500"
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        if (email) {
                          setIsSubscribed(true);
                          setEmail('');
                        }
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg text-white font-semibold flex items-center space-x-2"
                    >
                      <BsSend />
                      <span>{t('payment.email.subscribe')}</span>
                    </motion.button>
                  </div>
                ) : (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex items-center space-x-2 text-green-400"
                  >
                    <BsCheck2Circle />
                    <span>{t('payment.email.success')}</span>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* باکس آمار لحظه‌ای */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-green-500/20 rounded-xl">
                <BsClockHistory className="text-3xl text-green-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{t('payment.liveActivity.title')}</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-gray-300">{t('payment.liveActivity.transactions', { count: 24 })}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                    </span>
                    <span className="text-gray-300">{t('payment.liveActivity.wallets', { count: 12 })}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                    </span>
                    <span className="text-gray-300">{t('payment.liveActivity.elite', { count: 3 })}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* مودال جزئیات تراکنش */}
        <AnimatePresence>
          {selectedTransaction && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedTransaction(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-gray-800 rounded-2xl p-6 max-w-md w-full border border-gray-700"
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="text-2xl font-bold text-white mb-4">{t('payment.details.title')}</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between pb-2 border-b border-gray-700">
                    <span className="text-gray-400">{t('payment.details.hash')}</span>
                    <span className="text-white font-mono text-sm">{selectedTransaction.hash}</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-gray-700">
                    <span className="text-gray-400">{t('payment.details.wallet')}</span>
                    <span className="text-white font-mono text-sm">{selectedTransaction.wallet}</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-gray-700">
                    <span className="text-gray-400">{t('payment.details.package')}</span>
                    <span className="text-white">{selectedTransaction.type}</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-gray-700">
                    <span className="text-gray-400">{t('payment.details.tokens')}</span>
                    <span className="text-white font-bold">{selectedTransaction.amount} LUSD</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-gray-700">
                    <span className="text-gray-400">{t('payment.details.value')}</span>
                    <span className="text-white font-bold">${selectedTransaction.value}</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-gray-700">
                    <span className="text-gray-400">{t('payment.details.bonus')}</span>
                    <span className="text-green-400">{selectedTransaction.bonus}</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-gray-700">
                    <span className="text-gray-400">{t('payment.details.date')}</span>
                    <span className="text-white">{new Date(selectedTransaction.date).toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex justify-end mt-6">
                  <button
                    onClick={() => setSelectedTransaction(null)}
                    className="px-4 py-2 bg-gray-700 rounded-lg text-white hover:bg-gray-600"
                  >
                    {t('payment.details.close')}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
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

export default PaymentHistory;