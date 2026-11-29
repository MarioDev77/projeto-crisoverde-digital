import Reveal from '../components/Reveal.jsx';
import BrandFloaters from '../components/BrandFloaters.jsx';
import { LINKS } from '../links';

const FLOATERS = [
  ['10%', '8%', 34, 0.14, '1.4s', '7.5s'],
  ['80%', '12%', 28, 0.12, '2.4s', '7.8s'],
  ['15%', '88%', 36, 0.15, '0.4s', '9.0s'],
  ['85%', '85%', 30, 0.13, '5.5s', '11.0s'],
];

export default function CtaCrisomoeda() {
  return (
    <section className="cta-crisomoeda" id="crisomoeda">
      {/* .hero-grid-bg e .hero-orbs ficam ocultos pelo CSS; mantidos como no HTML original */}
      <div className="hero-grid-bg" style={{ opacity: 0.4 }}></div>
      <div className="hero-orbs">
        <div
          className="orb"
          style={{
            width: 400,
            height: 400,
            background: 'radial-gradient(circle,rgba(240,192,96,0.12),transparent 70%)',
            top: -50,
            left: '50%',
            transform: 'translateX(-50%)',
            animationDelay: '0s',
          }}
        ></div>
      </div>
      <BrandFloaters items={FLOATERS} style={{ filter: 'brightness(0) invert(1)' }} />
      <div className="container cta-content">
        <Reveal className="section-label light" style={{ justifyContent: 'center' }}>Inovação + Sustentabilidade</Reveal>
        <Reveal as="h2" className="section-title cta-title">Conheça a <span className="gold-text">Crisomoeda</span></Reveal>
        <Reveal as="p" className="cta-desc">Imagine ser recompensado por fazer o bem ao planeta. A Crisomoeda é nossa forma de reconhecer e valorizar cada ação sustentável — transformando hábitos ecológicos em valor real para quem pratica.</Reveal>
        <Reveal as="a" href={LINKS.crisomoeda} target="_blank" className="btn btn-gold btn-lg"> Acessar a Crisomoeda</Reveal>
      </div>
    </section>
  );
}
