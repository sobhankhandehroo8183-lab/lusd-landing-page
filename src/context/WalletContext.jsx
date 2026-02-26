// src/context/WalletContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { Web3Provider } from '@ethersproject/providers';

const WalletContext = createContext();

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within WalletProvider');
  }
  return context;
};

export const WalletProvider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [provider, setProvider] = useState(null);
  const [balance, setBalance] = useState(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState(null);

  const connectWallet = async () => {
    try {
      setConnecting(true);
      setError(null);

      if (!window.ethereum) {
        throw new Error(
          'MetaMask is not installed. Please install MetaMask and try again.'
        );
      }

      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      const chainIdHex = await window.ethereum.request({ method: 'eth_chainId' });

      const web3Provider = new Web3Provider(window.ethereum);
      const balanceWei = await web3Provider.getBalance(accounts[0]);
      const balanceInEth = parseFloat(web3Provider.formatEther(balanceWei)).toFixed(4);

      setAccount(accounts[0]);
      setChainId(parseInt(chainIdHex, 16));
      setProvider(web3Provider);
      setBalance(balanceInEth);

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

    } catch (err) {
      console.error('Error connecting wallet:', err);
      setError(err.message);
    } finally {
      setConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setChainId(null);
    setProvider(null);
    setBalance(null);

    if (window.ethereum) {
      window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum.removeListener('chainChanged', handleChainChanged);
    }
  };

  const handleAccountsChanged = (accounts) => {
    if (!accounts || accounts.length === 0) {
      disconnectWallet();
    } else {
      setAccount(accounts[0]);
    }
  };

  const handleChainChanged = (chainIdHex) => {
    setChainId(parseInt(chainIdHex, 16));
  };

  const shortenAddress = (address) => {
    if (!address) return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  useEffect(() => {
    const checkConnection = async () => {
      if (window.ethereum && window.ethereum.selectedAddress) {
        try {
          const accounts = [window.ethereum.selectedAddress];
          const chainIdHex = await window.ethereum.request({ method: 'eth_chainId' });
          const web3Provider = new Web3Provider(window.ethereum);
          const balanceWei = await web3Provider.getBalance(accounts[0]);
          const balanceInEth = parseFloat(web3Provider.formatEther(balanceWei)).toFixed(4);

          setAccount(accounts[0]);
          setChainId(parseInt(chainIdHex, 16));
          setProvider(web3Provider);
          setBalance(balanceInEth);
        } catch (err) {
          console.error('Error checking connection:', err);
        }
      }
    };

    checkConnection();

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, []);

  return (
    <WalletContext.Provider
      value={{
        account,
        chainId,
        provider,
        balance,
        connecting,
        error,
        connectWallet,
        disconnectWallet,
        shortenAddress,
        isConnected: !!account,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};