/* ==========================================================================
   Crisoverde Digital — Vinheta de abertura (versão curta, ~2 s)
   JavaScript puro, sem dependências.

   - exibe só na primeira visita da sessão (sessionStorage);
   - espera a logo carregar (no máximo 0,9 s) e toca ~1,5 s;
   - pode ser pulada: botão "Pular", Esc, toque/clique em qualquer lugar ou rolagem;
   - não trava a rolagem nem o acesso ao conteúdo;
   - ao iniciar a saída, dispara "intro:leave" (o hero entra) e depois remove a vinheta;
   - qualquer erro remove a vinheta e libera o site.

   Extras: ?intro=1 força a exibição. Evento "crisoverde:intro-end" em window ao terminar.
   ========================================================================== */
(function () {
  'use strict';

  var CONFIG = {
    storageKey: 'crisoverde:intro-seen',
    once: true,           // false = toda visita mostra a vinheta
    holdMs: 1500,         // quando a saída começa (a partir do início da animação)
    exitMs: 450,          // duração da dissolução (ver cv-leave no CSS)
    readyTimeoutMs: 900   // espera máxima pela logo
  };

  var root = document.documentElement;
  var intro = document.getElementById('cv-intro');
  if (!intro) return;

  var leaving = false, finished = false, announced = false;
  var leaveTimer = 0, backupTimer = 0;

  var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var forced = /[?&]intro=1(&|$)/.test(location.search);

  try {
    var seen = false;
    try { seen = sessionStorage.getItem(CONFIG.storageKey) === '1'; } catch (e) {}

    /* Já vista, ou movimento reduzido: não reproduz */
    if (!forced && ((CONFIG.once && seen) || reduced)) { finish(); return; }

    /* A rede de segurança do CSS já escondeu a vinheta (script chegou tarde) */
    if (window.getComputedStyle(intro).visibility === 'hidden') { finish(); return; }

    try { sessionStorage.setItem(CONFIG.storageKey, '1'); } catch (e) {}

    intro.setAttribute('data-cv-ready', '');   // o JS assumiu: desarma a rede de segurança do CSS

    var skipBtn = intro.querySelector('[data-cv-skip]');
    if (skipBtn) skipBtn.addEventListener('click', leave);
    intro.addEventListener('pointerdown', leave);                     // toque/clique em qualquer lugar
    window.addEventListener('wheel', leave, { passive: true });       // rolagem
    window.addEventListener('touchmove', leave, { passive: true });
    document.addEventListener('keydown', onKey);

    whenReady().then(start, start);
  } catch (err) {
    finish();   // o site nunca fica preso atrás da vinheta
  }

  function start() {
    if (finished || leaving) return;
    intro.classList.add('is-playing');
    leaveTimer = window.setTimeout(leave, reduced ? 1200 : CONFIG.holdMs);
  }

  function announceLeave() {
    if (announced) return;
    announced = true;
    root.classList.remove('cv-intro-active');   // libera a entrada do hero
    try { document.dispatchEvent(new Event('intro:leave')); } catch (e) {}
  }

  function leave() {
    if (leaving || finished) return;
    leaving = true;
    window.clearTimeout(leaveTimer);
    intro.classList.add('is-leaving');
    announceLeave();

    intro.addEventListener('animationend', function onEnd(ev) {
      if (ev.target !== intro) return;
      intro.removeEventListener('animationend', onEnd);
      finish();
    });
    backupTimer = window.setTimeout(finish, CONFIG.exitMs + 300);   // plano B
  }

  function finish() {
    if (finished) return;
    finished = true;
    window.clearTimeout(leaveTimer);
    window.clearTimeout(backupTimer);
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('wheel', leave);
    window.removeEventListener('touchmove', leave);
    announceLeave();
    if (intro.parentNode) intro.parentNode.removeChild(intro);
    try { window.dispatchEvent(new CustomEvent('crisoverde:intro-end')); } catch (e) {}
  }

  function onKey(ev) {
    if (ev.key === 'Escape' || ev.key === 'Esc') leave();
  }

  /* Espera a logo (ou o tempo limite) para não começar com a imagem pela metade */
  function whenReady() {
    var img = intro.querySelector('.cv-logo');
    var wait = (!img || (img.complete && img.naturalWidth)) ? Promise.resolve() : new Promise(function (resolve) {
      img.addEventListener('load', resolve, { once: true });
      img.addEventListener('error', resolve, { once: true });
    });
    var timeout = new Promise(function (resolve) { window.setTimeout(resolve, CONFIG.readyTimeoutMs); });
    return Promise.race([wait, timeout]);
  }
})();
