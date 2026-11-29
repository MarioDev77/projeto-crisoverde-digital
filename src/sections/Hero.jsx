import { brasao, heroLimpo, heroLimpo960 } from '../assets';
import { LINKS } from '../links';
import HeroVideo from '../components/HeroVideo.jsx';

/* Atributos data-in: animação de entrada (heroIn), que só começa quando a vinheta sai
   (html.cv-intro-active pausa a animação — ver styles/intro.css). */
export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="heroTitle">
      <HeroVideo />
      <div className="hero-inner">

        <div className="hero-copy">
          <p className="hero-eyebrow" style={{ '--i': 0 }} data-in="">
            <img src={brasao} alt="" width="28" height="28" />Educação ambiental · Crisópolis, Bahia
          </p>
          <h1 className="hero-title" id="heroTitle" style={{ '--i': 1 }} data-in="">
            O futuro não se ensina apenas. <em>Se pratica.</em>
          </h1>
          <p className="hero-desc" style={{ '--i': 2 }} data-in="">
            O Crisoverde Digital usa jogos e tecnologia para transformar o que se aprende sobre meio ambiente em hábitos sustentáveis do dia a dia.
          </p>

          <div className="hero-buttons" style={{ '--i': 3 }} data-in="">
            <a href="#proposito" className="btn btn-primary btn-lg">Conheça o projeto</a>
            <a href="#jogos" className="btn btn-outline btn-lg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4" /></svg>
              Explorar os jogos
            </a>
          </div>
        </div>

        <figure className="hero-visual" style={{ '--i': 2 }} data-in="">
          <img
            className="hero-img"
            src={heroLimpo}
            srcSet={`${heroLimpo960} 960w, ${heroLimpo} 1920w`}
            sizes="(max-width: 860px) 100vw, 50vw"
            width="1920"
            height="960"
            loading="lazy"
            decoding="async"
            alt="Crisoman e Crisogirl, heróis de capacete verde com o símbolo da reciclagem, flutuam sobre uma Crisópolis do futuro com parques, painéis solares e turbinas eólicas."
          />
          <figcaption className="hero-caption">Crisoman e Crisogirl em uma Crisópolis sustentável</figcaption>
        </figure>

        <div className="hero-more">
          {/* Dado com contexto e fonte.
              Para completar a fonte, acrescente na linha .hero-fact-src o ano, a amostra e o método da pesquisa
              (ex.: "Pesquisa Crisoverde Digital, 2025, n = ..."). */}
          <aside className="hero-fact" style={{ '--i': 4 }} data-in="" aria-label="Dado da pesquisa do projeto">
            <p className="hero-fact-num">13,8%</p>
            <div className="hero-fact-body">
              <p className="hero-fact-text">
                da população realiza a separação efetiva dos resíduos, embora <strong>74%</strong> saibam identificar o que é reciclável.
              </p>
              <p className="hero-fact-src">Fonte: pesquisa do projeto Crisoverde Digital. <a href="#proposito">Ver contexto</a></p>
            </div>
          </aside>

          <p className="hero-links" style={{ '--i': 5 }} data-in="">
            <a href={LINKS.app} target="_blank" rel="noopener">Acessar o app Crisoverde</a>
          </p>
        </div>

      </div>
    </section>
  );
}
