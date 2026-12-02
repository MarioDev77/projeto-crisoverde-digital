import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from '../components/Reveal.jsx';

const DEPOIMENTOS = [
  {
    initials: 'AP', name: 'Ana Paula', role: 'Participante do projeto',
    text: 'Depois de jogar, comecei a separar meu lixo corretamente em casa. Parece simples, mas nunca tinha prestado atenção nos detalhes — agora ensino minha família também.',
  },
  {
    initials: 'RS', name: 'Rafael Santos', role: 'Estudante universitário',
    text: 'Uma forma inteligente e divertida de aprender sustentabilidade. Os jogos são envolventes e você não percebe que está sendo educado — é entretenimento com propósito real.',
  },
  {
    initials: 'MC', name: 'Maria Costa', role: 'Professora de Ciências',
    text: 'Como professora, usei o Crisoverde Digital na sala de aula. Foi transformador — os alunos se engajaram e o debate sobre meio ambiente nunca foi tão rico e natural.',
  },
];

const N = DEPOIMENTOS.length;
const INTERVAL = 3000;                 // ms de cada depoimento em destaque
const INTERVAL_REDUCED = 5000;         // com movimento reduzido: troca mais calma (e sem deslizar)
const OFFSETS = [-3, -2, -1, 0, 1, 2, 3]; // posições renderizadas ao redor do card ativo
const SWIPE_MIN = 50;                  // px para contar como "arrastar"
const mod = (a, n) => ((a % n) + n) % n;

/* Carrossel infinito sem "reset": `pos` é um contador absoluto que só cresce (ou decresce) —
   nunca volta ao início. Cada posição visível (−3…+3) mostra DEPOIMENTOS[pos+offset mod N],
   então depois do último card o primeiro já está entrando pela direita, sem salto e sem espaço vazio.
   Os cards são só apresentação repetida dos mesmos dados (nada é duplicado no array). */
export default function Depoimentos() {
  const [pos, setPos] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef(null);
  const swipeX = useRef(null);

  // prefers-reduced-motion: continua automático, mas sem deslizar (só troca com fade) e mais devagar
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Só roda quando a seção está na tela e a aba está ativa (economiza CPU)
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const sync = () => setTabHidden(document.hidden);
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);

  const running = !userPaused && !hovered && !focused && inView && !tabHidden;

  // O timer reinicia a cada mudança de `pos`, então navegar manualmente dá o tempo completo de leitura
  useEffect(() => {
    if (!running) return undefined;
    const id = setTimeout(() => setPos((p) => p + 1), reduced ? INTERVAL_REDUCED : INTERVAL);
    return () => clearTimeout(id);
  }, [running, pos, reduced]);

  const go = useCallback((delta) => setPos((p) => p + delta), []);
  const current = mod(pos, N);
  const goToIndex = (i) => {
    const half = Math.floor(N / 2);
    go(mod(i - current + half, N) - half); // caminho mais curto até o card escolhido
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  };

  // Mouse pausa; toque não (no celular o "hover" emulado deixaria o carrossel parado)
  const onPointerEnter = (e) => { if (e.pointerType === 'mouse') setHovered(true); };
  const onPointerLeave = (e) => { if (e.pointerType === 'mouse') setHovered(false); };
  const onPointerDown = (e) => { if (e.pointerType !== 'mouse') swipeX.current = e.clientX; };
  const onPointerUp = (e) => {
    if (swipeX.current === null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) >= SWIPE_MIN) go(dx < 0 ? 1 : -1);
  };
  const onFocus = (e) => { if (e.target.matches(':focus-visible')) setFocused(true); };
  const onBlur = () => setFocused(false);

  return (
    <section className="depoimentos-section" id="depoimentos">
      <div className="container">
        <Reveal className="section-top">
          <div className="section-label">Depoimentos</div>
          <h2 className="section-title dark-text">O que dizem os participantes</h2>
        </Reveal>

        <Reveal
          className="depo-carousel"
          role="region"
          aria-roledescription="carrossel"
          aria-label="Depoimentos"
          onPointerEnter={onPointerEnter}
          onPointerLeave={onPointerLeave}
          onFocus={onFocus}
          onBlur={onBlur}
        >
          <div
            className="depo-viewport"
            ref={rootRef}
            tabIndex={0}
            aria-label="Use as setas do teclado para trocar de depoimento"
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => { swipeX.current = null; }}
          >
            <div className="depo-track" aria-live={running ? 'off' : 'polite'}>
              {OFFSETS.map((o) => {
                const abs = pos + o;
                const d = DEPOIMENTOS[mod(abs, N)];
                const dist = Math.abs(o);
                const state = dist === 0 ? 'is-active' : dist === 1 ? 'is-near' : 'is-far';
                return (
                  <div
                    key={abs}
                    className={`depo-card ${state}`}
                    style={{ '--o': o }}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${mod(abs, N) + 1} de ${N}`}
                    aria-hidden={dist === 0 ? undefined : true}
                    onClick={dist === 1 ? () => go(o) : undefined}
                  >
                    <div className="depo-stars">★★★★★</div>
                    <div className="depo-quote-mark">{'"'}</div>
                    <p className="depo-text">{d.text}</p>
                    <div className="depo-author">
                      <div className="depo-avatar">{d.initials}</div>
                      <div>
                        <div className="depo-name">{d.name}</div>
                        <div className="depo-role">{d.role}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="depo-controls">
            <button type="button" className="depo-btn" onClick={() => go(-1)} aria-label="Depoimento anterior">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <div className="depo-dots">
              {DEPOIMENTOS.map((d, i) => (
                <button
                  key={d.initials}
                  type="button"
                  className={`depo-dot${i === current ? ' is-current' : ''}`}
                  onClick={() => goToIndex(i)}
                  aria-label={`Depoimento ${i + 1} de ${N}: ${d.name}`}
                  aria-current={i === current ? 'true' : undefined}
                />
              ))}
            </div>
            <button type="button" className="depo-btn" onClick={() => go(1)} aria-label="Próximo depoimento">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button
                type="button"
                className="depo-btn depo-btn--pause"
                onClick={() => setUserPaused((v) => !v)}
                aria-label={userPaused ? 'Retomar rotação automática' : 'Pausar rotação automática'}
                aria-pressed={userPaused}
              >
                {userPaused ? (
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" /></svg>
                )}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
