import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import './i18n'
import { WalletProvider } from './context/WalletContext'
import { ThemeProvider } from './context/ThemeContext'

// Override console methods to filter MetaMask warnings
const originalConsoleError = console.error;
const originalConsoleWarn = console.warn;

console.error = (...args) => {
  if (
    args[0]?.includes?.('lockdown') ||
    args[0]?.includes?.('Removing intrinsics') ||
    args[0]?.includes?.('Metamask') ||
    args[0]?.includes?.('SES') ||
    args[0]?.includes?.('Hardened') ||
    args[0]?.includes?.('Compartment')
  ) {
    return;
  }
  originalConsoleError(...args);
};

console.warn = (...args) => {
  if (
    args[0]?.includes?.('lockdown') ||
    args[0]?.includes?.('Removing intrinsics') ||
    args[0]?.includes?.('Metamask') ||
    args[0]?.includes?.('SES') ||
    args[0]?.includes?.('Buffer')
  ) {
    return;
  }
  originalConsoleWarn(...args);
};

// Handle uncaught errors
window.addEventListener('error', (event) => {
  if (
    event.message?.includes?.('lockdown') ||
    event.message?.includes?.('Removing intrinsics') ||
    event.message?.includes?.('Metamask')
  ) {
    event.preventDefault();
    return false;
  }
});

window.addEventListener('unhandledrejection', (event) => {
  if (
    event.reason?.message?.includes?.('lockdown') ||
    event.reason?.message?.includes?.('Removing intrinsics') ||
    event.reason?.message?.includes?.('Metamask')
  ) {
    event.preventDefault();
    return false;
  }
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <WalletProvider>
        <App />
      </WalletProvider>
    </ThemeProvider>
  </React.StrictMode>
);