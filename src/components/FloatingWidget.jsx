import { crisoIaLogo } from '../assets';
import { LINKS } from '../links';

/* Botão flutuante: link direto para a CRISO.IA */
export default function FloatingWidget() {
  return (
    <a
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
