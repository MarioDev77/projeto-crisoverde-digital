import { useCallback, useEffect, useRef, useState } from 'react';

/* Tags do Propósito: hover pulsa (CSS .ptag) e o clique abre um card de vidro
   com o significado resumido. Um único card compartilhado, ancorado na tag ativa. */

const ICONS = {
  recycle: (
    <path d="M7 19H4.8a1.8 1.8 0 0 1-1.6-2.7L5 13.5M7 19l-2-2m2 2 2-2M10.5 5.2a1.8 1.8 0 0 1 3.1 0l1.4 2.4M10.5 5.2 9 7.7m1.5-2.5L13 6m6.9 11.8a1.8 1.8 0 0 1-1.6 1.2H14m0 0 2-2m-2 2 2 2m2.7-10.8 1.6 2.8M18.7 8.2l-2.8-.5m2.8.5L19 5.4" />
  ),
  book: <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5v-15ZM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5v-15Z" />,
  leaf: <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14m-1 1c1-4 3-7 6-10" />,
  game: <path d="M7 9h10a4 4 0 0 1 3.9 4.9l-.6 3a2.2 2.2 0 0 1-3.8 1.1L14.5 16h-5l-2 2a2.2 2.2 0 0 1-3.8-1.1l-.6-3A4 4 0 0 1 7 9Zm.5 2.5v3m-1.5-1.5h3m6.5-.5h.01m2 1h.01" />,
  people: <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 8a6 6 0 0 1 12 0M16 11a2.6 2.6 0 1 0 0-5.2M17.5 14.3A5.5 5.5 0 0 1 21 19" />,
};

const ITEMS = [
  { id: 'reciclagem', label: 'Reciclagem', icon: 'recycle', kicker: 'O que é',
    text: 'Dar um novo destino ao que seria lixo: separar corretamente os resíduos para que virem matéria-prima e não poluição.' },
  { id: 'educacao', label: 'Educação', icon: 'book', kicker: 'O que é',
    text: 'Educação ambiental na prática, que sai do caderno e chega ao dia a dia de crianças, famílias e escolas.' },
  { id: 'sustentabilidade', label: 'Sustentabilidade', icon: 'leaf', kicker: 'O que é',
    text: 'Hábitos que cuidam do presente sem comprometer o futuro, equilibrando pessoas, natureza e comunidade.' },
  { id: 'gamificacao', label: 'Gamificação', icon: 'game', kicker: 'O que é',
    text: 'Jogos, desafios e recompensas que tornam aprender divertido e ajudam a transformar atitudes em hábito.' },
  { id: 'impacto', label: 'Impacto Social', icon: 'people', kicker: 'O que é',
    text: 'Resultados reais para Crisópolis e região: mais consciência, mais participação e uma comunidade mais limpa.' },
];

const CARD_W = 340;
const EXIT_MS = 260;

export default function TagCards() {
  const wrapRef = useRef(null);
  const cardRef = useRef(null);
  const btnRefs = useRef({});
  const timer = useRef(null);
  const [shown, setShown] = useState(null);   // id do card montado
  const [leaving, setLeaving] = useState(false);
  const [pos, setPos] = useState({ left: 0, top: 0, arrow: 40, ox: 40 });

  const place = useCallback((id) => {
    const wrap = wrapRef.current;
    const btn = btnRefs.current[id];
    if (!wrap || !btn) return;
    const w = Math.min(CARD_W, wrap.clientWidth);
    const center = btn.offsetLeft + btn.offsetWidth / 2;
    const left = Math.max(0, Math.min(center - w / 2, wrap.clientWidth - w));
    const arrow = Math.max(22, Math.min(center - left, w - 22));
    setPos({ left, top: btn.offsetTop + btn.offsetHeight + 14, arrow, width: w });
  }, []);

  const close = useCallback((returnFocus = false) => {
    if (!shown || leaving) return;
    setLeaving(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setShown(null);
      setLeaving(false);
    }, EXIT_MS);
    if (returnFocus && btnRefs.current[shown]) btnRefs.current[shown].focus();
  }, [shown, leaving]);

  const toggle = (id) => {
    clearTimeout(timer.current);
    if (shown === id && !leaving) { close(); return; }
    setLeaving(false);
    place(id);
    setShown(id);
  };

  useEffect(() => {
    if (!shown) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') close(true); };
    const onDown = (e) => {
      if (cardRef.current?.contains(e.target)) return;
      if (Object.values(btnRefs.current).some((b) => b?.contains(e.target))) return;
      close();
    };
    const onResize = () => place(shown);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
      window.removeEventListener('resize', onResize);
    };
  }, [shown, close, place]);

  useEffect(() => () => clearTimeout(timer.current), []);

  /* Spotlight: o brilho acompanha o ponteiro dentro do card */
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const item = ITEMS.find((i) => i.id === shown);

  return (
    <div className="proposito-tags-wrap" ref={wrapRef}>
      <div className="proposito-tags">
        {ITEMS.map((it) => (
          <button
            key={it.id}
            type="button"
            ref={(el) => { btnRefs.current[it.id] = el; }}
            className={`ptag${shown === it.id && !leaving ? ' is-active' : ''}`}
            aria-expanded={shown === it.id && !leaving}
            aria-controls="ptag-card"
            onClick={() => toggle(it.id)}
          >
            {it.label}
          </button>
        ))}
      </div>

      {item && (
        <div
          key={item.id}
          id="ptag-card"
          ref={cardRef}
          role="region"
          aria-labelledby="ptag-card-title"
          className="ptag-card"
          data-state={leaving ? 'closing' : 'open'}
          style={{
            left: pos.left, top: pos.top, width: pos.width,
            '--arrow': `${pos.arrow}px`,
            transformOrigin: `${pos.arrow}px -10px`,
          }}
          onPointerMove={onMove}
        >
          <span className="ptag-card-arrow" aria-hidden="true" />
          <span className="ptag-card-spot" aria-hidden="true" />
          <span className="ptag-card-shine" aria-hidden="true" />
          <div className="ptag-card-body">
            <span className="ptag-card-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                {ICONS[item.icon]}
              </svg>
            </span>
            <div className="ptag-card-copy">
              <span className="ptag-card-kicker">{item.kicker}</span>
              <h3 id="ptag-card-title" className="ptag-card-title">{item.label}</h3>
              <p className="ptag-card-text">{item.text}</p>
            </div>
            <button type="button" className="ptag-card-close" aria-label="Fechar" onClick={() => close(true)}>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
