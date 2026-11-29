import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/* Content-Security-Policy original do index.html.
   Só é injetada no build/preview: em desenvolvimento o Vite e o React Fast Refresh
   usam um script inline e um WebSocket, que a política (script-src 'self') bloquearia. */
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "media-src 'self'",
  "connect-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ');

const cspMeta = () => ({
  name: 'crisoverde:csp-meta',
  apply: 'build',
  transformIndexHtml: (html) =>
    html.replace('<!--CSP-->', `<meta http-equiv="Content-Security-Policy" content="${CSP}">`),
});

export default defineConfig({
  plugins: [react(), cspMeta()],
  // Vercel serve o site na raiz do domínio
  base: '/',
});
