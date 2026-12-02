import BrandFloaters from './BrandFloaters.jsx';
import { logoEscola, bandeiraBahia } from '../assets';
import { LINKS } from '../links';
import { openCookieSettings } from '../lib/consent';

const FLOATERS = [
  ['10%', '90%', 30, 0.06, '3.7s', '10.7s'],
  ['60%', '4%', 26, 0.05, '4.8s', '11.7s'],
  ['30%', '50%', 28, 0.06, '4.4s', '11.6s'],
];

/* Link de coluna: o <span> interno recebe o sublinhado animado (acompanha só a largura do texto) */
function FooterLink({ href, external, children }) {
  return (
    <a href={href} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
      <span>{children}</span>
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <BrandFloaters items={FLOATERS} />
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logos">
              <img src={logoEscola} alt="Colégio Estadual Eudóxia Maria" className="footer-logo" />
              <img src={bandeiraBahia} alt="Governo da Bahia" className="footer-logo govba-footer" />
            </div>
            <p className="footer-name"><strong>Crisoverde Digital</strong></p>
            <p className="footer-sub">Projeto Educacional e Sustentável</p>
            <p className="footer-escola">Colégio Estadual de Tempo Integral Eudóxia Maria · Crisópolis, Bahia</p>
            <div className="footer-social">
              <a href={LINKS.instagram} target="_blank" rel="noopener" className="social-link" title="Instagram" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
              </a>
              <a href={LINKS.youtube} target="_blank" rel="noopener" className="social-link" title="YouTube" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" /></svg>
              </a>
            </div>
          </div>
          <nav className="footer-links-col" aria-label="Navegação do rodapé">
            <h5>Navegação</h5>
            <FooterLink href="#proposito">Propósito</FooterLink>
            <FooterLink href="#video">Personagens</FooterLink>
            <FooterLink href="#jogos">Jogos</FooterLink>
            <FooterLink href="#ods">ODS</FooterLink>
            <FooterLink href="#depoimentos">Depoimentos</FooterLink>
          </nav>
          <nav className="footer-links-col" aria-label="Projeto">
            <h5>Projeto</h5>
            <FooterLink href="#jogos">Operação Reciclagem</FooterLink>
            <FooterLink href="#jogos">Quiz Sustentável</FooterLink>
            <FooterLink href={LINKS.crisomoeda} external>Crisomoeda</FooterLink>
            <FooterLink href={LINKS.instagram} external>Instagram</FooterLink>
            <FooterLink href={LINKS.bot} external>CRISO.IA</FooterLink>
          </nav>
        </div>
        <div className="footer-bottom">
          <p className="footer-tag">Educar. Conscientizar. Transformar.</p>
          <div className="footer-meta">
            <p className="footer-copy">© 2026 Crisoverde Digital. Todos os direitos reservados.</p>
            <div className="footer-legal">
              <a href="/cookies">Política de Cookies</a>
              <button type="button" onClick={openCookieSettings}>Preferências de cookies</button>
            </div>
            <p className="footer-dev">
              Desenvolvido por{' '}
              <a href={LINKS.operacaoReciclagem} target="_blank" rel="noopener" className="footer-dev-link">MarioDev77</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
