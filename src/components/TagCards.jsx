import { useCallback, useEffect, useRef, useState } from 'react';
import CategoryIcon from './category-icons';

/* Tags do Propósito: hover pulsa (CSS .ptag) e o clique abre um card de vidro
   com o significado resumido. Um único card compartilhado, ancorado na tag ativa. */

const ITEMS = [
  { id: 'reciclagem', label: 'Reciclagem', icon: 'reciclagem', kicker: 'O que é',
    text: 'Dar um novo destino ao que seria lixo: separar corretamente os resíduos para que virem matéria-prima e não poluição.' },
  { id: 'educacao', label: 'Educação', icon: 'educacao', kicker: 'O que é',
    text: 'Educação ambiental na prática, que sai do caderno e chega ao dia a dia de crianças, famílias e escolas.' },
  { id: 'sustentabilidade', label: 'Sustentabilidade', icon: 'sustentabilidade', kicker: 'O que é',
    text: 'Hábitos que cuidam do presente sem comprometer o futuro, equilibrando pessoas, natureza e comunidade.' },
  { id: 'gamificacao', label: 'Gamificação', icon: 'gamificacao', kicker: 'O que é',
    text: 'Jogos, desafios e recompensas que tornam aprender divertido e ajudam a transformar atitudes em hábito.' },
  { id: 'impacto', label: 'Impacto Social', icon: 'impacto', kicker: 'O que é',
    text: 'Resultados reais para Crisópolis e região: mais consciência, mais participação e uma comunidade mais limpa.' },
];

const CARD_W = 380;
const EXIT_MS = 260;

export default function TagCards() {
  const wrapRef = useRef(null);
  const cardRef = useRef(null);
  const btnRefs = useRef({});
  const timer = useRef(null);
  const [shown, setShown] = useState(null);   // id do card montado
  const [leaving, setLeaving] = useState(false);
  const [replay, setReplay] = useState(0);   // reinicia as animações de uma execução (abrir o card / clicar no ícone)
  const [hot, setHot] = useState(null);       // { id, n }: tag cujo ícone faz a reação curta de hover/foco
  const hotTimer = useRef(null);
  const [pos, setPos] = useState({ left: 0, top: 0, arrow: 40, ox: 40 });

  const place = useCallback((id) => {
    const wrap = wrapRef.current;
    const btn = btnRefs.current[id];
    if (!wrap || !btn) return;
    const w = Math.min(CARD_W, wrap.clientWidth);
    const center = btn.offsetLeft + btn.offsetWidth / 2;
    const left = Math.max(0, Math.min(center - w / 2, wrap.clientWidth - w));
    const arrow = Math.max(22, Math.min(center - left, w - 22));
    // O card abre abaixo da última linha de tags (as tags quebram de linha em telas estreitas);
    // a setinha só aparece quando a tag clicada está nessa última linha.
    const bottoms = Object.values(btnRefs.current).filter(Boolean).map((b) => b.offsetTop + b.offsetHeight);
    const lastBottom = Math.max(...bottoms);
    const onLastRow = btn.offsetTop + btn.offsetHeight >= lastBottom - 2;
    setPos({ left, top: lastBottom + 14, arrow, width: w, showArrow: onLastRow });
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
    setReplay((n) => n + 1);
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

  useEffect(() => () => { clearTimeout(timer.current); clearTimeout(hotTimer.current); }, []);

  /* Reação curta do ícone na tag (hover do mouse ou foco por teclado). Dura 1,5 s e termina sozinha:
     não reinicia enquanto está tocando, então passar o mouse várias vezes não empilha animações. */
  const heat = (id) => {
    if (hot) return;
    setHot({ id, n: Date.now() });
    hotTimer.current = setTimeout(() => setHot(null), 1500);
  };

  /* Reposiciona o card se o layout mudar (fontes carregando, quebra de linha das tags, rotação do celular) */
  useEffect(() => {
    if (!shown || typeof ResizeObserver === 'undefined' || !wrapRef.current) return undefined;
    const ro = new ResizeObserver(() => place(shown));
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, [shown, place]);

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
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') heat(it.id); }}
            onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) heat(it.id); }}
          >
            <CategoryIcon
              name={it.icon}
              playing={hot?.id === it.id && !(shown === it.id && !leaving)}
              replayKey={hot?.id === it.id ? hot.n : 0}
            />
            <span>{it.label}</span>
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
            transformOrigin: `${pos.arrow}px ${pos.showArrow ? '-10px' : '0px'}`,
          }}
          onPointerMove={onMove}
        >
          {pos.showArrow && <span className="ptag-card-arrow" aria-hidden="true" />}
          <span className="ptag-card-spot" aria-hidden="true" />
          <span className="ptag-card-shine" aria-hidden="true" />
          <div className="ptag-card-body">
            <span className="ptag-card-icon" aria-hidden="true" onClick={() => setReplay((n) => n + 1)}>
              <CategoryIcon name={item.icon} playing={!leaving} replayKey={replay} />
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
