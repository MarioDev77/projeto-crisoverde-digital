import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/* Barra de porcentagem com animação de carregamento.
   A barra só começa a encher quando ela mesma aparece na tela (e não quando o card inteiro entra),
   e o número sobe junto até o valor final.
   Fases: 'idle' (valor final visível, sem JS/sem animação) → 'armed' (zerada, aguardando) → 'loaded' (animando). */
const DURATION = 1600; // ms — mantenha igual ao --pbar-time em style.css
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3); // mesma curva do cubic-bezier(.33,1,.68,1) do CSS

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function ProgressBar({ label, value, tone = 'green', delay = 0 }) {
  const ref = useRef(null);
  const [phase, setPhase] = useState('idle');
  const [shown, setShown] = useState(value);
  const decimals = Number.isInteger(value) ? 0 : 1;
  const format = (n) => `${n.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}%`;

  // Zera a barra antes da primeira pintura (evita o "piscar" do valor cheio).
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    setShown(0);
    setPhase('armed');
  }, []);

  // Dispara quando a barra está bem visível.
  useEffect(() => {
    if (phase !== 'armed') return undefined;
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPhase('loaded');
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [phase]);

  // Conta o número de 0 até o valor final, sincronizado com a largura da barra.
  useEffect(() => {
    if (phase !== 'loaded') return undefined;
    let raf;
    let start;
    const timer = setTimeout(() => {
      const tick = (now) => {
        if (start === undefined) start = now;
        const t = Math.min((now - start) / DURATION, 1);
        setShown(value * easeOutCubic(t));
        if (t < 1) raf = requestAnimationFrame(tick);
        else setShown(value);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [phase, value, delay]);

  const cls = ['pbar', tone === 'gold' ? 'pbar--gold' : '', phase === 'armed' ? 'is-armed' : '', phase === 'loaded' ? 'is-loaded' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={ref} className={cls} style={{ '--w': `${value}%`, '--pbar-delay': `${delay}ms` }}>
      <div className="pbar-head">
        <span>{label}</span>
        {/* O número animado fica oculto para leitores de tela, que leem só o valor final. */}
        <strong className={tone}>
          <span aria-hidden="true">{format(shown)}</span>
          <span className="sr-only">{format(value)}</span>
        </strong>
      </div>
      <div className="pbar-track" aria-hidden="true"><span></span></div>
    </div>
  );
}
