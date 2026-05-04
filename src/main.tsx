import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Fix for "Cannot set property fetch of #<Window> which has only a getter"
// This can happen in sandboxed environments where fetch is protected.
try {
  const windowFetchDescriptor = Object.getOwnPropertyDescriptor(window, 'fetch');
  if (windowFetchDescriptor && !windowFetchDescriptor.writable && windowFetchDescriptor.configurable && !windowFetchDescriptor.set) {
    const originalFetch = window.fetch;
    Object.defineProperty(window, 'fetch', {
      value: originalFetch,
      writable: true,
      configurable: true,
      enumerable: true
    });
  }
} catch (e) {
  console.debug('Failed to redefine fetch descriptor:', e);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
