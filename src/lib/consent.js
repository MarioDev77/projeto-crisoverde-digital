/* Consentimento de cookies (LGPD) — fonte única da verdade.
   - Guarda a escolha no cookie próprio `cv_cookie_consent` (180 dias).
   - Estatísticas (Vercel Web Analytics) só carregam DEPOIS de autorizadas.
   - Nada opcional é marcado previamente; sem escolha válida o site volta a perguntar.
   Use `useConsent()` nos componentes e `openCookieSettings()` para reabrir as preferências. */
import { useSyncExternalStore } from 'react';

export const COOKIE_NAME = 'cv_cookie_consent';
/* Mude esta versão quando a Política de Cookies mudar de forma relevante:
   todo mundo será consultado de novo. */
export const POLICY_VERSION = '2026-11-29';
const MAX_AGE_DAYS = 180;
const ANALYTICS_SRC = '/_vercel/insights/script.js';
const ANALYTICS_ATTR = 'data-cv-analytics';

/* ---------- cookie ---------- */
function readCookie() {
  try {
    const hit = document.cookie.split('; ').find((c) => c.startsWith(`${COOKIE_NAME}=`));
    if (!hit) return null;
    const data = JSON.parse(decodeURIComponent(hit.slice(COOKIE_NAME.length + 1)));
    if (!data || data.version !== POLICY_VERSION || typeof data.analytics !== 'boolean') return null;
    return { analytics: data.analytics, version: data.version, date: data.date };
  } catch {
    return null; // cookie ausente, corrompido ou de versão antiga
  }
}

function writeCookie(consent) {
  const value = encodeURIComponent(JSON.stringify(consent));
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${COOKIE_NAME}=${value}; Max-Age=${MAX_AGE_DAYS * 86400}; Path=/; SameSite=Lax${secure}`;
}

/* ---------- estatísticas (Vercel Web Analytics) ---------- */
function loadAnalytics() {
  if (!import.meta.env.PROD) return; // em desenvolvimento não existe /_vercel/insights
  if (document.querySelector(`script[${ANALYTICS_ATTR}]`)) return;
  window.va = window.va || function va() { (window.vaq = window.vaq || []).push(arguments); };
  const s = document.createElement('script');
  s.src = ANALYTICS_SRC;
  s.defer = true;
  s.setAttribute(ANALYTICS_ATTR, '');
  document.head.appendChild(s);
}

function unloadAnalytics() {
  document.querySelectorAll(`script[${ANALYTICS_ATTR}]`).forEach((el) => el.remove());
  try { delete window.va; delete window.vaq; } catch { /* ignora */ }
}

function applyConsent(consent) {
  if (consent && consent.analytics) loadAnalytics();
  else unloadAnalytics();
}

/* ---------- store mínimo (useSyncExternalStore) ---------- */
let state = { consent: readCookie(), settingsOpen: false };
const listeners = new Set();
const emit = (next) => { state = { ...state, ...next }; listeners.forEach((l) => l()); };
const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };
const getSnapshot = () => state;

/* Chamado uma vez ao iniciar o site: reaplica a escolha já salva */
export function initConsent() {
  applyConsent(state.consent);
}

export function saveConsent(analytics) {
  const consent = { analytics: !!analytics, version: POLICY_VERSION, date: new Date().toISOString() };
  writeCookie(consent);
  applyConsent(consent);
  emit({ consent, settingsOpen: false });
}

export const acceptAll = () => saveConsent(true);
export const rejectOptional = () => saveConsent(false);
export const openCookieSettings = () => emit({ settingsOpen: true });
export const closeCookieSettings = () => emit({ settingsOpen: false });

export function useConsent() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
