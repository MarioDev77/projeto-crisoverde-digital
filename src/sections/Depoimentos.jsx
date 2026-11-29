import Reveal from '../components/Reveal.jsx';

const DEPOIMENTOS = [
  {
    initials: 'AP', name: 'Ana Paula', role: 'Participante do projeto',
    text: 'Depois de jogar, comecei a separar meu lixo corretamente em casa. Parece simples, mas nunca tinha prestado atenção nos detalhes — agora ensino minha família também.',
  },
  {
    initials: 'RS', name: 'Rafael Santos', role: 'Estudante universitário', className: 'delay-1',
    text: 'Uma forma inteligente e divertida de aprender sustentabilidade. Os jogos são envolventes e você não percebe que está sendo educado — é entretenimento com propósito real.',
  },
  {
    initials: 'MC', name: 'Maria Costa', role: 'Professora de Ciências', className: 'delay-2',
    text: 'Como professora, usei o Crisoverde Digital na sala de aula. Foi transformador — os alunos se engajaram e o debate sobre meio ambiente nunca foi tão rico e natural.',
  },
];

export default function Depoimentos() {
  return (
    <section className="depoimentos-section" id="depoimentos">
      <div className="container">
        <Reveal className="section-top">
          <div className="section-label">Depoimentos</div>
          <h2 className="section-title dark-text">O que dizem os participantes</h2>
        </Reveal>
        <div className="depo-grid">
          {DEPOIMENTOS.map((d) => (
            <Reveal key={d.initials} className={`depo-card${d.className ? ` ${d.className}` : ''}`}>
              <div className="depo-stars">★★★★★</div>
              <div className="depo-quote-mark">{'"'}</div>
              <p className="depo-text">{d.text}</p>
              <div className="depo-author">
                <div className="depo-avatar">{d.initials}</div>
                <div>
                  <div className="depo-name">{d.name}</div>
                  <div className="depo-role">{d.role}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
