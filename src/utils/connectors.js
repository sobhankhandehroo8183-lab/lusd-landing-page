// src/utils/connectors.js
import { InjectedConnector } from 'wagmi/connectors/injected';
import { mainnet, goerli, polygon, bsc, bscTestnet, polygonMumbai } from 'wagmi/chains';

export const injected = new InjectedConnector({
  chains: [mainnet, goerli, polygon, polygonMumbai, bsc, bscTestnet],
});

export const chains = {
  1: 'Ethereum Mainnet',
  3: 'Ropsten Testnet',
  4: 'Rinkeby Testnet',
  5: 'Goerli Testnet',
  42: 'Kovan Testnet',
  56: 'Binance Smart Chain',
  97: 'BSC Testnet',
  137: 'Polygon Mainnet',
  80001: 'Mumbai Testnet',
};