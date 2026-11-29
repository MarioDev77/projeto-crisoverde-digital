import Reveal from '../components/Reveal.jsx';
import { propositoProblema } from '../assets';

const TAGS = ['Reciclagem', 'Educação', 'Sustentabilidade', 'Gamificação', 'Impacto Social'];

export default function Proposito() {
  return (
    <section className="proposito" id="proposito">
      <div className="container">
        <div className="proposito-grid">
          <div className="proposito-text">
            <Reveal className="section-label">Nosso Propósito</Reveal>
            <Reveal as="h2" className="section-title dark-text">Transformando consciência em ação</Reveal>
            <Reveal as="p">O <strong>CRISOVERDE DIGITAL</strong> nasceu para transformar educação ambiental em comportamento real.</Reveal>
            <Reveal as="p">Mais do que ensinar, nosso projeto cria experiências práticas e digitais capazes de desenvolver hábitos sustentáveis e gerar impacto positivo na comunidade de Crisópolis e região.</Reveal>
            <Reveal as="p">Acreditamos que a mudança começa quando o conhecimento encontra a experiência — e é exatamente isso que construímos: <strong>pontes entre o saber e o fazer.</strong></Reveal>
            <Reveal className="proposito-tags">
              {TAGS.map((tag) => (
                <span key={tag} className="ptag"> {tag}</span>
              ))}
            </Reveal>
            <Reveal as="a" href="#jogos" className="proposito-cta">Ver os jogos <span aria-hidden="true">→</span></Reveal>
          </div>
          <Reveal className="proposito-visual delay-2">
            <figure className="proposito-fig">
              <img src={propositoProblema} alt="Crisoman e Crisogirl em uma rua tomada pelo lixo" width="1200" height="675" loading="lazy" />
              <figcaption>Crisoman e Crisogirl diante do descarte incorreto de lixo.</figcaption>
            </figure>
            {/* Mesma fonte do dado no hero. Para completar, acrescente ano, amostra e método em .paradoxo-src. */}
            <div className="paradoxo-card">
              <div className="paradoxo-label">O Paradoxo Ambiental</div>
              <p className="paradoxo-lead">Saber não é o mesmo que fazer.</p>
              <div className="paradoxo-bars">
                <div className="pbar" style={{ '--w': '74%' }}>
                  <div className="pbar-head"><span>Sabem identificar recicláveis</span><strong className="green">74%</strong></div>
                  <div className="pbar-track" aria-hidden="true"><span></span></div>
                </div>
                <div className="pbar pbar--gold" style={{ '--w': '13.8%' }}>
                  <div className="pbar-head"><span>Realizam a separação efetiva dos resíduos</span><strong className="gold">13,8%</strong></div>
                  <div className="pbar-track" aria-hidden="true"><span></span></div>
                </div>
              </div>
              <p className="paradoxo-footer">O Crisoverde Digital fecha essa lacuna</p>
              <p className="paradoxo-src">Fonte: pesquisa do projeto Crisoverde Digital.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
