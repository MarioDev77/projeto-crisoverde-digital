import { useEffect, useRef, useState } from 'react';
import { logoEscola, bandeiraBahia } from '../assets';
import { LINKS } from '../links';

const NAV_LINKS = [
  ['#proposito', 'Propósito'],
  ['#video', 'Vídeo'],
  ['#jogos', 'Jogos'],
  ['#ods', 'ODS'],
  ['#depoimentos', 'Depoimentos'],
  ['#chatbot', 'Assistente'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const btnRef = useRef(null);

  /* Navbar muda de aparência depois de rolar 60 px */
  useEffect(() => {
    let tick = false;
    const update = () => { tick = false; setScrolled(window.scrollY > 60); };
    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  /* Menu aberto: avisa o resto da página (esconde o botão flutuante), fecha com Esc, toque fora
     ou ao voltar para a tela larga (>900px), e devolve o foco ao botão. */
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    if (!menuOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') { setMenuOpen(false); btnRef.current?.focus(); } };
    const onPointer = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setMenuOpen(false); };
    const wide = window.matchMedia('(min-width: 901px)');
    const onWide = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    wide.addEventListener('change', onWide);
    return () => {
      document.body.classList.remove('menu-open');
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      wide.removeEventListener('change', onWide);
    };
  }, [menuOpen]);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar" ref={navRef}>
      <div className="nav-inner">
        <div className="nav-logos">
          <img src={logoEscola} alt="Colégio Estadual Eudóxia Maria" className="nav-logo escola-logo" />
          <img src={bandeiraBahia} alt="Governo da Bahia" className="nav-logo govba-logo" />
          <span className="nav-brand">CRISO<span className="brand-verde">VERDE</span> <span className="brand-digital">DIGITAL</span></span>
        </div>
        <ul className="nav-links">
          {NAV_LINKS.map(([href, label]) => (
            <li key={href}><a href={href}>{label}</a></li>
          ))}
          <li><a href={LINKS.crisomoeda} target="_blank" rel="noopener noreferrer" className="nav-cta">Crisomoeda</a></li>
        </ul>
        <button
          ref={btnRef}
          className={`nav-menu-btn${menuOpen ? ' open' : ''}`}
          id="menuBtn"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="navMobile"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
      <div className={`nav-mobile${menuOpen ? ' open' : ''}`} id="navMobile">
        <ul>
          {NAV_LINKS.map(([href, label]) => (
            <li key={href}><a href={href} className="mob-link" onClick={closeMenu}>{label}</a></li>
          ))}
          <li><a href={LINKS.crisomoeda} target="_blank" rel="noopener noreferrer" className="mob-link" onClick={closeMenu}>Crisomoeda</a></li>
        </ul>
      </div>
    </nav>
  );
}
