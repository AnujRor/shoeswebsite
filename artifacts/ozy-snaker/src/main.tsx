import { createRoot } from 'react-dom/client';

import { setDefaultHeader } from '@workspace/api-client-react';
import App from './App';

// Har visitor ka apna cart — random id browser mein save hoti hai aur har API
// request ke saath x-cart-session header mein jaati hai.
const CART_SESSION_KEY = 'ozy_cart_session';
function newSessionId(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
}
function getCartSessionId(): string {
  try {
    const saved = localStorage.getItem(CART_SESSION_KEY);
    if (saved && /^[A-Za-z0-9_-]{16,64}$/.test(saved)) return saved;
    const id = newSessionId();
    localStorage.setItem(CART_SESSION_KEY, id);
    return id;
  } catch {
    // localStorage blocked (private mode) — session lasts for this tab only
    return newSessionId();
  }
}
setDefaultHeader('x-cart-session', getCartSessionId());

import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
