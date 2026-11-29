import { useEffect, useRef, useState } from 'react';

/* Vinheta de abertura (~2 s · 1x por sessão · pulável).
   Porta do antigo js/intro.js. Estilos em styles/intro.css; a decisão "mostrar ou não" antes
   da primeira pintura continua em public/assets/js/intro-guard.js (roda no <head>).
   Pular: botão, Esc, toque/clique em qualquer lugar ou rolagem.
   ?intro=1 força a exibição. Evento "crisoverde:intro-end" em window ao terminar. */

const CONFIG = {
  storageKey: 'crisoverde:intro-seen',
  once: true,           // false = toda visita mostra a vinheta
  holdMs: 1500,         // quando a saída começa (a partir do início da animação)
  exitMs: 450,          // duração da dissolução (ver cv-leave no CSS)
  readyTimeoutMs: 900,  // espera máxima pela logo
};

const LOGO_SRC = '/assets/img/intro-logo.png'; // em public/ (também pré-carregada no index.html)

const prefersReducedMotion = () =>
  !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const isForced = () => /[?&]intro=1(&|$)/.test(window.location.search);
const wasSeen = () => {
  try { return sessionStorage.getItem(CONFIG.storageKey) === '1'; } catch { return false; }
};
// Só lê o estado (sem efeitos colaterais), então é seguro rodar duas vezes no StrictMode
const shouldPlay = () => isForced() || !((CONFIG.once && wasSeen()) || prefersReducedMotion());

export default function Intro() {
  const [play] = useState(shouldPlay);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);     // o JS assumiu: desarma a rede de segurança do CSS
  const [playing, setPlaying] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const introRef = useRef(null);
  const logoRef = useRef(null);
  const leaveRef = useRef(() => {});

  useEffect(() => {
    const root = document.documentElement;
    const intro = introRef.current;
    const reduced = prefersReducedMotion();
    let leftIntro = false, finished = false, announced = false, cancelled = false;
    let leaveTimer = 0, backupTimer = 0, readyTimer = 0;

    function announceLeave() {
      if (announced) return;
      announced = true;
      root.classList.remove('cv-intro-active');   // libera a entrada do hero
      try { document.dispatchEvent(new Event('intro:leave')); } catch { /* sem suporte */ }
    }

    function onAnimationEnd(ev) {
      if (ev.target !== intro) return;
      finish();
    }

    function removeListeners() {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(backupTimer);
      window.clearTimeout(readyTimer);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', leave);
      window.removeEventListener('touchmove', leave);
      if (intro) intro.removeEventListener('animationend', onAnimationEnd);
    }

    function finish() {
      if (finished) return;
      finished = true;
      removeListeners();
      announceLeave();
      setVisible(false);
      try { window.dispatchEvent(new CustomEvent('crisoverde:intro-end')); } catch { /* sem suporte */ }
    }

    function leave() {
      if (leftIntro || finished) return;
      leftIntro = true;
      window.clearTimeout(leaveTimer);
      setLeaving(true);
      announceLeave();
      intro.addEventListener('animationend', onAnimationEnd);
      backupTimer = window.setTimeout(finish, CONFIG.exitMs + 300);   // plano B
    }

    function start() {
      if (cancelled || finished || leftIntro) return;
      setPlaying(true);
      leaveTimer = window.setTimeout(leave, reduced ? 1200 : CONFIG.holdMs);
    }

    function onKey(ev) {
      if (ev.key === 'Escape' || ev.key === 'Esc') leave();
    }

    /* Espera a logo (ou o tempo limite) para não começar com a imagem pela metade */
    function whenReady() {
      const img = logoRef.current;
      const wait = (!img || (img.complete && img.naturalWidth))
        ? Promise.resolve()
        : new Promise((resolve) => {
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
          });
      const timeout = new Promise((resolve) => { readyTimer = window.setTimeout(resolve, CONFIG.readyTimeoutMs); });
      return Promise.race([wait, timeout]);
    }

    leaveRef.current = leave;

    try {
      /* Não deve tocar (já vista / movimento reduzido): libera o site */
      if (!play || !intro) { finish(); return undefined; }

      /* A rede de segurança do CSS já escondeu a vinheta (o app chegou tarde) */
      if (window.getComputedStyle(intro).visibility === 'hidden') { finish(); return undefined; }

      try { sessionStorage.setItem(CONFIG.storageKey, '1'); } catch { /* storage indisponível */ }
      setReady(true);

      window.addEventListener('wheel', leave, { passive: true });       // rolagem
      window.addEventListener('touchmove', leave, { passive: true });
      document.addEventListener('keydown', onKey);

      whenReady().then(start, start);
    } catch {
      finish();   // o site nunca fica preso atrás da vinheta
    }

    return () => {
      cancelled = true;
      removeListeners();
    };
  }, [play]);

  if (!play || !visible) return null;

  return (
    <div
      id="cv-intro"
      ref={introRef}
      className={`cv-intro${playing ? ' is-playing' : ''}${leaving ? ' is-leaving' : ''}`}
      role="region"
      aria-label="Abertura Crisoverde Digital"
      data-cv-ready={ready ? '' : undefined}
      onPointerDown={() => leaveRef.current()}   // toque/clique em qualquer lugar
    >
      <div className="cv-content">
        <div className="cv-bg" aria-hidden="true"></div>
        <div className="cv-center">
          <img
            ref={logoRef}
            className="cv-logo"
            src={LOGO_SRC}
            alt="Crisoverde Digital"
            width="1020"
            height="464"
            decoding="async"
          />
          <span className="cv-bar" aria-hidden="true"></span>
        </div>
        <button
          type="button"
          className="cv-skip"
          aria-label="Pular abertura (tecla Esc)"
          onClick={() => leaveRef.current()}
        >
          Pular <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
