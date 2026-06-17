import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { 
  FaTwitter, 
  FaDiscord, 
  FaTelegram, 
  FaGithub,
  FaYoutube,
  FaInstagram,
  FaEnvelope,
  FaGlobe,
  FaGamepad,
  FaGift,
  FaChartLine,
  FaFileAlt,
  FaQuestionCircle,
  FaShieldAlt,
  FaCrown
} from 'react-icons/fa';
import { BsLightningCharge } from 'react-icons/bs';
import LUSDCoin from '../common/LUSDCoin';

const Footer = () => {
  const { t } = useTranslation();

  const socialLinks = [
    { icon: <FaTwitter />, href: '#', color: 'hover:text-blue-400' },
    { icon: <FaDiscord />, href: '#', color: 'hover:text-indigo-400' },
    { icon: <FaTelegram />, href: '#', color: 'hover:text-sky-400' },
    { icon: <FaGithub />, href: '#', color: 'hover:text-gray-300' },
    { icon: <FaYoutube />, href: '#', color: 'hover:text-red-500' },
    { icon: <FaInstagram />, href: '#', color: 'hover:text-pink-500' }
  ];

  const quickLinks = [
    { icon: <FaGamepad />, key: 'game', href: '#' },
    { icon: <FaGift />, key: 'prize', href: '#' },
    { icon: <FaChartLine />, key: 'stats', href: '#' },
    { icon: <FaFileAlt />, key: 'docs', href: '#' },
    { icon: <FaQuestionCircle />, key: 'faq', href: '#' },
    { icon: <FaShieldAlt />, key: 'security', href: '#' }
  ];

  const contactInfo = [
    { icon: <FaEnvelope />, text: 'support@lusd.game', href: 'mailto:support@lusd.game' },
    { icon: <FaGlobe />, text: 'www.lusd.game', href: 'https://www.lusd.game' },
    { icon: <FaTelegram />, text: '@LUSD_Community', href: 'https://t.me/LUSD_Community' }
  ];

  return (
    <footer className="relative bg-gradient-to-b from-gray-900 to-gray-950 border-t border-yellow-400/20 overflow-hidden">
      {/* پس‌زمینه با سکه‌های شناور */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 opacity-5 hidden md:block">
          <LUSDCoin size={80} />
        </div>
        <div className="absolute bottom-10 right-10 opacity-5 hidden md:block">
          <LUSDCoin size={120} />
        </div>
        <div className="absolute top-1/2 left-1/4 opacity-5 hidden lg:block">
          <LUSDCoin size={60} />
        </div>
        
        {/* گرادیانت‌های نوری */}
        <div className="absolute top-0 left-0 w-48 md:w-96 h-48 md:h-96 bg-yellow-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-48 md:w-96 h-48 md:h-96 bg-orange-500/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        {/* بخش اصلی فوتر - ۳ ستونه در دسکتاپ، ۱ ستون در موبایل */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mb-8 md:mb-12">
          {/* ستون اول - لوگو و توضیحات */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-yellow-400 blur-lg opacity-50"></div>
                <FaCrown className="relative text-3xl md:text-4xl text-yellow-400" />
              </div>
              <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 text-transparent bg-clip-text">
                LUSD
              </span>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              {t('footer.description')}
            </p>

            {/* شبکه‌های اجتماعی - گرید ۳×۲ در موبایل */}
            <div className="grid grid-cols-3 gap-2 pt-4 max-w-xs">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`
                    w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gray-800/50 backdrop-blur-sm
                    border border-yellow-400/30 flex items-center justify-center
                    text-gray-400 transition-all duration-300
                    ${social.color} hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-400/20
                  `}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>

            {/* آمار سریع */}
            <div className="flex flex-wrap items-center gap-3 md:gap-4 pt-4">
              <div className="flex items-center gap-2">
                <BsLightningCharge className="text-yellow-400" />
                <span className="text-xs md:text-sm text-gray-400">24/7 Live</span>
              </div>
              <div className="w-px h-4 bg-gray-700 hidden xs:block"></div>
              <div className="flex items-center gap-2">
                <LUSDCoin size={14} />
                <span className="text-xs md:text-sm text-gray-400">LUSD</span>
              </div>
            </div>
          </motion.div>

          {/* ستون دوم - لینک‌های سریع */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-1 h-6 bg-yellow-400 rounded-full"></span>
              {t('footer.quickLinks')}
            </h3>

            <div className="grid grid-cols-2 gap-2 md:gap-3">
              {quickLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  whileHover={{ x: 3 }}
                  className="flex items-center gap-2 text-gray-400 hover:text-yellow-400 transition-colors text-xs md:text-sm group"
                >
                  <span className="text-yellow-400/70 group-hover:text-yellow-400 transition-colors text-sm">
                    {link.icon}
                  </span>
                  <span>{t(`footer.${link.key}`)}</span>
                </motion.a>
              ))}
            </div>

            {/* برچسب‌های امنیتی */}
            <div className="flex flex-wrap gap-2 pt-4">
              <span className="px-2 md:px-3 py-1 bg-yellow-500/10 border border-yellow-500/30 rounded-full text-xs text-yellow-400 flex items-center gap-1">
                <FaShieldAlt className="text-xs" /> {t('footer.badgeAudit')}
              </span>
              <span className="px-2 md:px-3 py-1 bg-yellow-500/10 border border-yellow-500/30 rounded-full text-xs text-yellow-400 flex items-center gap-1">
                <BsLightningCharge className="text-xs" /> {t('footer.badgeSecure')}
              </span>
            </div>
          </motion.div>

          {/* ستون سوم - اطلاعات تماس */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-1 h-6 bg-yellow-400 rounded-full"></span>
              {t('footer.contactUs')}
            </h3>

            <div className="space-y-2 md:space-y-3">
              {contactInfo.map((contact, index) => (
                <motion.a
                  key={index}
                  href={contact.href}
                  whileHover={{ x: 3 }}
                  className="flex items-center gap-3 p-2 md:p-3 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700 hover:border-yellow-400/30 transition-all group"
                >
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-400 group-hover:bg-yellow-500/20 transition-colors">
                    {contact.icon}
                  </div>
                  <span className="text-xs md:text-sm text-gray-300 group-hover:text-white transition-colors truncate">
                    {contact.text}
                  </span>
                </motion.a>
              ))}
            </div>

            {/* خبرنامه */}
            <div className="pt-4">
              <p className="text-xs text-gray-500 mb-2">{t('footer.newsletter')}</p>
              <div className="flex flex-col xs:flex-row gap-2">
                <input
                  type="email"
                  placeholder={t('footer.emailPlaceholder')}
                  className="flex-1 px-3 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition-colors w-full"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 md:px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg text-sm font-medium text-gray-900 whitespace-nowrap"
                >
                  {t('footer.subscribe')}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* خط جداکننده */}
        <div className="h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent my-6 md:my-8"></div>

        {/* بخش پایانی - کپی‌رایت و لوگو */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
        >
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs md:text-sm text-gray-500">
            <LUSDCoin size={14} />
            <span>© 2026 LUSD Fund.</span>
            <span>{t('footer.rights')}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
            <a href="#" className="text-xs text-gray-500 hover:text-yellow-400 transition-colors">
              {t('footer.terms')}
            </a>
            <span className="text-gray-700 text-xs">•</span>
            <a href="#" className="text-xs text-gray-500 hover:text-yellow-400 transition-colors">
              {t('footer.privacy')}
            </a>
            <span className="text-gray-700 text-xs">•</span>
            <a href="#" className="text-xs text-gray-500 hover:text-yellow-400 transition-colors">
              {t('footer.whitepaper')}
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;