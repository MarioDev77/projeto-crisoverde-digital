import Reveal from '../components/Reveal.jsx';
import BrandFloaters from '../components/BrandFloaters.jsx';
import { ods4, ods11, ods12, ods13 } from '../assets';
import { LINKS } from '../links';

const FLOATERS = [
  ['6%', '6%', 38, 0.09, '1.4s', '9.7s'],
  ['90%', '10%', 32, 0.08, '2.2s', '10.0s'],
  ['12%', '92%', 42, 0.1, '3.8s', '7.3s'],
  ['88%', '88%', 34, 0.08, '0.1s', '11.2s'],
  ['50%', '3%', 36, 0.09, '1.6s', '8.2s'],
];

const INTRO_CARDS = [
  {
    title: 'O que são as ODS?',
    text: 'As ODS são metas globais estabelecidas pela ONU para promover o desenvolvimento sustentável até 2030, abrangendo educação, cidades, consumo e ação climática.',
  },
  {
    className: 'delay-1',
    title: 'ODS e o Crisoverde Digital',
    text: 'O Crisoverde Digital está alinhado aos ODS ao incentivar educação ambiental, conscientização e desenvolvimento de hábitos sustentáveis nas comunidades.',
  },
];

const ODS = [
  {
    num: 4, color: '#E5243B', img: ods4, alt: 'ODS 4 — Educação de Qualidade',
    title: 'Educação de Qualidade',
    desc: 'Promover educação inclusiva, equitativa e de qualidade para todos.',
    rel: 'O Crisoverde Digital promove educação ambiental acessível e gamificada para toda a comunidade.',
  },
  {
    num: 11, color: '#FD9D24', img: ods11, alt: 'ODS 11 — Cidades Sustentáveis', className: 'delay-1',
    title: 'Cidades e Comunidades Sustentáveis',
    desc: 'Tornar cidades e comunidades mais inclusivas, seguras e sustentáveis.',
    rel: 'Contribuímos para a gestão adequada de resíduos e limpeza urbana em Crisópolis.',
  },
  {
    num: 12, color: '#BF8B2E', img: ods12, alt: 'ODS 12 — Consumo Responsável', className: 'delay-2',
    title: 'Consumo e Produção Responsáveis',
    desc: 'Garantir padrões sustentáveis de consumo e produção.',
    rel: 'Nossos jogos incentivam diretamente a reciclagem e o reaproveitamento de materiais.',
  },
  {
    num: 13, color: '#3F7E44', img: ods13, alt: 'ODS 13 — Ação Climática', className: 'delay-3',
    title: 'Ação Contra a Mudança Climática',
    desc: 'Tomar medidas urgentes para combater as mudanças climáticas.',
    rel: 'Educando para a ação climática local como forma de impacto global real.',
  },
];

export default function Ods() {
  return (
    <section className="ods-section" id="ods">
      <BrandFloaters items={FLOATERS} />
      <div className="container">
        <Reveal className="ods-top">
          <div className="section-label light">Impacto Global</div>
          <h2 className="section-title">Objetivos de Desenvolvimento Sustentável</h2>
        </Reveal>
        <div className="ods-intro-grid">
          {INTRO_CARDS.map((card) => (
            <Reveal key={card.title} className={`ods-intro-card${card.className ? ` ${card.className}` : ''}`}>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="ods-grid">
          {ODS.map((o) => (
            <Reveal
              key={o.num}
              className={`ods-card${o.className ? ` ${o.className}` : ''}`}
              style={{ '--ods-color': o.color }}
            >
              <img src={o.img} alt={o.alt} className="ods-img" width="60" height="60" loading="lazy" />
              <div className="ods-num">{`ODS ${o.num}`}</div>
              <h4>{o.title}</h4>
              <p className="ods-desc">{o.desc}</p>
              <p className="ods-rel">{o.rel}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="ods-cta">
          <a href={LINKS.crisomoeda} target="_blank" className="btn btn-crisomoeda"> Conheça também a Crisomoeda</a>
        </Reveal>
      </div>
    </section>
  );
}
