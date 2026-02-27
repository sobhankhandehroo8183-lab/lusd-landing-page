// src/context/WalletContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { ethers } from 'ethers';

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

      // Check if MetaMask is installed
      if (typeof window === 'undefined' || !window.ethereum) {
        window.open('https://metamask.io/download/', '_blank');
        throw new Error('Please install MetaMask to connect your wallet');
      }

      // Request account access
      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      }).catch(err => {
        if (err.code === 4001) {
          throw new Error('Please connect to MetaMask to continue');
        }
        throw err;
      });
      
      if (!accounts || accounts.length === 0) {
        throw new Error('No accounts found');
      }

      // Get chain ID
      const chainIdHex = await window.ethereum.request({ 
        method: 'eth_chainId' 
      });

      // Create provider
      const web3Provider = new ethers.providers.Web3Provider(window.ethereum);
      
      // Get balance
      const balanceWei = await web3Provider.getBalance(accounts[0]);
      const balanceInEth = ethers.utils.formatEther(balanceWei);
      const formattedBalance = parseFloat(balanceInEth).toFixed(4);

      // Update state
      setAccount(accounts[0]);
      setChainId(parseInt(chainIdHex, 16));
      setProvider(web3Provider);
      setBalance(formattedBalance);
      
      // Setup event listeners
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
      
    } catch (err) {
      console.error('Connection error:', err.message);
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
    setError(null);
    
    // Remove event listeners
    if (window.ethereum) {
      window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum.removeListener('chainChanged', handleChainChanged);
    }
  };

  const handleAccountsChanged = (accounts) => {
    if (!accounts || accounts.length === 0) {
      // User disconnected their wallet
      disconnectWallet();
    } else if (accounts[0] !== account) {
      // User switched account
      setAccount(accounts[0]);
      // Update balance for new account
      if (provider) {
        provider.getBalance(accounts[0]).then(balanceWei => {
          const balanceInEth = ethers.utils.formatEther(balanceWei);
          setBalance(parseFloat(balanceInEth).toFixed(4));
        }).catch(console.error);
      }
    }
  };

  const handleChainChanged = (chainIdHex) => {
    // Convert hex to number
    const newChainId = parseInt(chainIdHex, 16);
    setChainId(newChainId);
    
    // Update provider
    if (window.ethereum) {
      const web3Provider = new ethers.providers.Web3Provider(window.ethereum);
      setProvider(web3Provider);
    }
  };

  const shortenAddress = (address) => {
    if (!address || typeof address !== 'string') return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  // Check if wallet was previously connected
  useEffect(() => {
    const checkConnection = async () => {
      if (typeof window !== 'undefined' && window.ethereum && window.ethereum.selectedAddress) {
        try {
          const accounts = [window.ethereum.selectedAddress];
          const chainIdHex = await window.ethereum.request({ method: 'eth_chainId' });
          const web3Provider = new ethers.providers.Web3Provider(window.ethereum);
          const balanceWei = await web3Provider.getBalance(accounts[0]);
          const balanceInEth = ethers.utils.formatEther(balanceWei);
          const formattedBalance = parseFloat(balanceInEth).toFixed(4);

          setAccount(accounts[0]);
          setChainId(parseInt(chainIdHex, 16));
          setProvider(web3Provider);
          setBalance(formattedBalance);
        } catch (err) {
          console.error('Error checking connection:', err);
        }
      }
    };

    checkConnection();

    // Cleanup event listeners on unmount
    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, []); // Empty dependency array - run only once on mount

  const value = {
    account,
    chainId,
    provider,
    balance,
    connecting,
    error,
    connectWallet,
    disconnectWallet,
    shortenAddress,
    isConnected: !!account
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};