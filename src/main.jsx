import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/style.css';
import './styles/intro.css';
import './styles/glass.css';
import './styles/category-icons.css';
import './styles/cookies.css';
import App from './App.jsx';
import CookiePolicy from './pages/CookiePolicy.jsx';
import CookieConsent from './components/CookieConsent.jsx';
import { initConsent } from './lib/consent';

/* Roteamento mínimo: o site é uma página única; só /cookies é uma página à parte.
   (vercel.json reescreve /cookies para o index.html.) */
const path = window.location.pathname.replace(/\/+$/, '') || '/';
const isCookiePolicy = path === '/cookies' || path === '/cookies.html';

if (isCookiePolicy) {
  /* Sem vinheta de abertura nesta página */
  document.documentElement.classList.remove('cv-intro-active');
  document.documentElement.classList.add('cv-intro-skip');
}

/* Reaplica a escolha de cookies já salva (carrega as estatísticas só se autorizado) */
initConsent();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isCookiePolicy ? <CookiePolicy /> : <App />}
    <CookieConsent />
  </StrictMode>
);
