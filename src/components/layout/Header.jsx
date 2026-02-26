import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { HiOutlineMenu, HiX } from 'react-icons/hi'
import LanguageSwitcher from '../common/LanguageSwitcher'
import WalletConnect from '../wallet/WalletConnect'

const Header = () => {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed w-full bg-gray-900/95 backdrop-blur-sm z-50 border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* لوگو */}
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text">
            NFT PRO
          </div>

          {/* منوی دسکتاپ */}
          <nav className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            <a href="#home" className="text-gray-300 hover:text-white transition">{t('header.home')}</a>
            <a href="#collection" className="text-gray-300 hover:text-white transition">{t('header.collection')}</a>
            <a href="#roadmap" className="text-gray-300 hover:text-white transition">{t('header.roadmap')}</a>
            <a href="#faq" className="text-gray-300 hover:text-white transition">{t('header.faq')}</a>
          </nav>

          {/* دکمه‌های راست */}
          <div className="hidden md:flex items-center space-x-4 rtl:space-x-reverse">
            <LanguageSwitcher />
            <WalletConnect />
          </div>

          {/* دکمه موبایل */}
          <button 
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <HiX /> : <HiOutlineMenu />}
          </button>
        </div>

        {/* منوی موبایل */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-300 hover:text-white transition py-2">{t('header.home')}</a>
              <a href="#collection" className="text-gray-300 hover:text-white transition py-2">{t('header.collection')}</a>
              <a href="#roadmap" className="text-gray-300 hover:text-white transition py-2">{t('header.roadmap')}</a>
              <a href="#faq" className="text-gray-300 hover:text-white transition py-2">{t('header.faq')}</a>

              <div className="flex flex-col space-y-3 pt-2">
                <LanguageSwitcher />
                <WalletConnect />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header