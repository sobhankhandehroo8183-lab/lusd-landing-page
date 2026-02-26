// src/components/wallet/WalletConnect.jsx
import { useWallet } from '../../context/WalletContext';
import { BsWallet2, BsCopy, BsCheck2 } from 'react-icons/bs';
import { FiLogOut } from 'react-icons/fi';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const WalletConnect = () => {
  const { t } = useTranslation();
  const { 
    account, 
    balance, 
    connecting, 
    error, 
    connectWallet, 
    disconnectWallet, 
    shortenAddress,
    isConnected 
  } = useWallet();
  
  const [copied, setCopied] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const copyAddress = () => {
    if (!account) return;
    navigator.clipboard.writeText(account);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isConnected) {
    return (
      <button
        onClick={connectWallet}
        disabled={connecting}
        className="flex items-center space-x-2 px-4 py-2 rounded-lg 
                   bg-gradient-to-r from-purple-600 to-pink-600 
                   hover:from-purple-700 hover:to-pink-700 
                   transition disabled:opacity-50 disabled:cursor-not-allowed rtl:space-x-reverse"
      >
        <BsWallet2 className={connecting ? 'animate-pulse' : ''} />
        <span className="text-sm">
          {connecting ? t('wallet.connecting') : t('header.connectWallet')}
        </span>
      </button>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowDetails(prev => !prev)}
        className="flex items-center space-x-2 px-4 py-2 rounded-lg 
                   bg-gradient-to-r from-purple-600 to-pink-600 
                   hover:from-purple-700 hover:to-pink-700 
                   transition rtl:space-x-reverse"
      >
        <BsWallet2 />
        <span className="text-sm">{shortenAddress(account)}</span>
      </button>

      {showDetails && (
        <div className="absolute top-full mt-2 right-0 bg-gray-800 
                        rounded-lg shadow-xl border border-gray-700 
                        p-4 w-64 z-50">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm text-gray-400">{t('wallet.address')}</span>
            <button
              onClick={copyAddress}
              className="text-gray-400 hover:text-white transition"
            >
              {copied ? <BsCheck2 className="text-green-500" /> : <BsCopy />}
            </button>
          </div>
          <p className="text-sm font-mono mb-3 break-all">{account}</p>
          
          <div className="mb-3">
            <span className="text-sm text-gray-400">{t('wallet.balance')}</span>
            <p className="text-sm font-semibold">{parseFloat(balance || 0).toFixed(4)} ETH</p>
          </div>

          <button
            onClick={disconnectWallet}
            className="w-full flex items-center justify-center space-x-2 
                       px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 
                       transition text-sm rtl:space-x-reverse"
          >
            <FiLogOut />
            <span>{t('wallet.disconnect')}</span>
          </button>
        </div>
      )}

      {error && (
        <div className="absolute top-full mt-2 right-0 bg-red-600 
                        text-white text-sm rounded-lg p-2 w-64 z-50">
          {error}
        </div>
      )}
    </div>
  );
};

export default WalletConnect;