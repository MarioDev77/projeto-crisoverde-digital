import { useEffect, useRef } from 'react';
import { crisoIaLogo } from '../assets';
import { LINKS } from '../links';

/* Botão flutuante: link direto para a CRISO.IA.
   No celular ele "sai da frente" enquanto a página rola (e some com o menu aberto, via CSS)
   e volta assim que a rolagem para — assim não cobre botões e textos de quem está lendo. */
export default function FloatingWidget() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const phone = window.matchMedia('(max-width: 600px)');
    let timer;
    const onScroll = () => {
      if (!phone.matches || !el) return;
      el.classList.add('is-away');
      clearTimeout(timer);
      timer = setTimeout(() => el.classList.remove('is-away'), 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(timer); };
  }, []);

  return (
    <a
      ref={ref}
      className="cv-widget-btn"
      id="cvWidgetBtn"
      href={LINKS.bot}
      target="_blank"
      rel="noopener"
      aria-label="Acessar a CRISO.IA"
      title="Acessar a CRISO.IA"
    >
      <img src={crisoIaLogo} alt="CRISO.IA" />
      <div className="cv-widget-badge"></div>
    </a>
  );
}
