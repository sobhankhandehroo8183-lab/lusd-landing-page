// src/components/layout/Footer.jsx
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaTwitter, FaDiscord, FaTelegram, FaGithub } from 'react-icons/fa';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* درباره */}
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 text-transparent bg-clip-text mb-4">
              LUSD
            </h3>
            <p className="text-gray-400 text-sm">
              {t('footer.description')}
            </p>
          </div>

          {/* لینک‌های سریع */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-400 hover:text-yellow-400 transition">{t('footer.about')}</a></li>
              <li><a href="#roadmap" className="text-gray-400 hover:text-yellow-400 transition">{t('footer.roadmap')}</a></li>
              <li><a href="#team" className="text-gray-400 hover:text-yellow-400 transition">{t('footer.team')}</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-yellow-400 transition">{t('footer.faq')}</a></li>
            </ul>
          </div>

          {/* منابع */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('footer.resources')}</h4>
            <ul className="space-y-2">
              <li><a href="#whitepaper" className="text-gray-400 hover:text-yellow-400 transition">{t('footer.whitepaper')}</a></li>
              <li><a href="#docs" className="text-gray-400 hover:text-yellow-400 transition">{t('footer.documentation')}</a></li>
              <li><a href="#terms" className="text-gray-400 hover:text-yellow-400 transition">{t('footer.terms')}</a></li>
              <li><a href="#privacy" className="text-gray-400 hover:text-yellow-400 transition">{t('footer.privacy')}</a></li>
            </ul>
          </div>

          {/* شبکه‌های اجتماعی */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('footer.followUs')}</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition text-2xl">
                <FaTwitter />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition text-2xl">
                <FaDiscord />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition text-2xl">
                <FaTelegram />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition text-2xl">
                <FaGithub />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2026 LUSD. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;