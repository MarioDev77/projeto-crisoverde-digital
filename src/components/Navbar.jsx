import { useEffect, useState } from 'react';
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

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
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
          <li><a href={LINKS.crisomoeda} target="_blank" className="nav-cta">Crisomoeda</a></li>
        </ul>
        <button
          className={`nav-menu-btn${menuOpen ? ' open' : ''}`}
          id="menuBtn"
          aria-label="Menu"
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
          <li><a href={LINKS.crisomoeda} target="_blank" className="mob-link" onClick={closeMenu}>Crisomoeda</a></li>
        </ul>
      </div>
    </nav>
  );
}
