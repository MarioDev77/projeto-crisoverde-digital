import Reveal from '../components/Reveal.jsx';
import { crisoIaLogo } from '../assets';
import { LINKS } from '../links';

const FEATURES = [
  ['Respostas instantâneas', 'Responde em segundos sobre qualquer dúvida do projeto'],
  ['IA com contexto do projeto', 'Treinado com todas as informações do ecossistema Crisoverde'],
  ['Especialista em meio ambiente', 'Domina reciclagem, coleta seletiva, sustentabilidade e mais'],
];

const TAGS = ['Reciclagem', 'Crisomoeda', 'CrisoApp', 'Meio Ambiente'];

export default function Chatbot() {
  return (
    <section className="cb" id="chatbot">
      <div className="container cb-grid">
        <div>
          <div className="cb-eyebrow"><i></i>Universo Crisoverde · Assistente Virtual</div>
          <h2 className="cb-title">Conheça a<br /><em>CRISO.IA</em></h2>
          <p className="cb-text">Nossa assistente de inteligência artificial agora vive em um app próprio, com login, histórico de conversas e uma experiência muito mais completa. Tire dúvidas sobre reciclagem, Crisomoeda, CrisoApp e sustentabilidade — disponível 24h.</p>
          <p className="cb-note"><strong>Protótipo em evolução:</strong> a CRISO.IA está em fase de testes e melhorias contínuas. Sua experiência ajuda a gente a evoluir a assistente — encontrou algo estranho? Isso é esperado num protótipo, e todo feedback é bem-vindo.</p>
          <div className="cb-tags">
            {TAGS.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <ul className="cb-feats">
            {FEATURES.map(([title, text], i) => (
              <Reveal as="li" key={title} style={{ '--i': i }}><strong>{title}</strong><span>{text}</span></Reveal>
            ))}
          </ul>
        </div>
        <div className="cb-card">
          <span className="cb-badge">Protótipo</span>
          <img className="cb-logo" src={crisoIaLogo} alt="CRISO.IA" width="84" height="84" loading="lazy" />
          <h3>CRISO.IA</h3>
          <p className="cb-sub">Sua assistente de sustentabilidade</p>
          <p className="cb-text">Crie sua conta gratuita em segundos e comece agora a testar a CRISO.IA — converse, tire dúvidas e explore o ecossistema Crisoverde em um app dedicado.</p>
          <a className="cb-btn" href={LINKS.bot} target="_blank" rel="noopener">Acessar a CRISO.IA</a>
          <a className="cb-link" href={LINKS.bot} target="_blank" rel="noopener">Ainda não tem conta? Crie grátis e teste agora →</a>
          <p className="cb-fine">A CRISO.IA é um protótipo em desenvolvimento contínuo pela equipe do Crisoverde Digital. Algumas funcionalidades ainda estão sendo aprimoradas — obrigado por testar e ajudar a melhorar!</p>
        </div>
      </div>
    </section>
  );
}
