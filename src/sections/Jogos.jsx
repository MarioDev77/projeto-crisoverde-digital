import Reveal from '../components/Reveal.jsx';
import { jogoOperacaoReciclagem, jogoQuiz, jogoCadernoVerde, jogoCrisoGuardian } from '../assets';
import { LINKS } from '../links';

const JOGOS = [
  {
    title: 'Operação Reciclagem',
    img: jogoOperacaoReciclagem,
    alt: 'Operação Reciclagem — jogo de separação de resíduos',
    tag: ' Ação + Raciocínio',
    desc: '"Separe corretamente o lixo antes que ele polua a cidade!"',
    badges: [' Separação Seletiva', ' Contra o tempo'],
    url: LINKS.operacaoReciclagem,
    className: 'jogo-card jogo-card--feature',
  },
  {
    title: 'Quiz Sustentável',
    img: jogoQuiz,
    alt: 'Quiz Sustentável — quiz educativo sobre meio ambiente',
    tag: ' Quiz Educativo',
    desc: '"Teste seus conhecimentos e descubra o quanto você sabe sobre o planeta."',
    badges: [' Conhecimento', ' Ranking'],
    url: LINKS.quiz,
    className: 'jogo-card delay-1',
  },
  {
    title: 'Caderno Verde',
    img: jogoCadernoVerde,
    alt: 'Caderno Verde — quiz educativo Crisoverde Digital',
    tag: ' Novo Quiz',
    desc: '"Um novo desafio para colocar seus conhecimentos sustentáveis à prova."',
    badges: [' Conhecimento', ' Novidade'],
    url: LINKS.cadernoVerde,
    className: 'jogo-card delay-2',
  },
  {
    title: 'Criso Guardian',
    img: jogoCrisoGuardian,
    alt: 'Criso Guardian — jogo de ação e estratégia ambiental',
    tag: ' Ação + Estratégia',
    desc: '"Vista a armadura de guardião e proteja o meio ambiente das ameaças que colocam o planeta em risco!"',
    badges: [' Proteção Ambiental', ' Novidade'],
    url: LINKS.crisoGuardian,
    className: 'jogo-card delay-3',
  },
];

export default function Jogos() {
  return (
    <section className="jogos-section" id="jogos">
      <div className="container">
        <Reveal className="section-top">
          <div className="section-label">Experiências Interativas</div>
          <h2 className="section-title">Aprender jogando</h2>
          <p className="section-subtitle">Jogos desenvolvidos para transformar educação ambiental em experiências memoráveis e significativas.</p>
        </Reveal>
        <div className="jogos-grid">
          {JOGOS.map((jogo) => (
            <Reveal key={jogo.title} className={jogo.className}>
              <div className="jogo-img-wrap">
                <img src={jogo.img} alt={jogo.alt} className="jogo-img" loading="lazy" width="800" height="450" />
              </div>
              <div className="jogo-body">
                <div className="jogo-tag">{jogo.tag}</div>
                <h3 className="jogo-title">{jogo.title}</h3>
                <p className="jogo-desc">{jogo.desc}</p>
                <div className="jogo-meta">
                  {jogo.badges.map((badge) => (
                    <span key={badge} className="jogo-badge">{badge}</span>
                  ))}
                </div>
                <a href={jogo.url} target="_blank" rel="noopener" className="btn btn-primary jogo-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                  JOGAR AGORA
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
