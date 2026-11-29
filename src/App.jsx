import Intro from './components/Intro.jsx';
import Navbar from './components/Navbar.jsx';
import FloatingWidget from './components/FloatingWidget.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import Proposito from './sections/Proposito.jsx';
import VideoGallery from './sections/VideoGallery.jsx';
import Jogos from './sections/Jogos.jsx';
import Ods from './sections/Ods.jsx';
import Depoimentos from './sections/Depoimentos.jsx';
import CtaCrisomoeda from './sections/CtaCrisomoeda.jsx';
import Chatbot from './sections/Chatbot.jsx';

/* Modelo para quando as fotos reais da comunidade chegarem (estava comentado no index.html):
   criar sections/Comunidade.jsx com <section className="comunidade" id="comunidade"> contendo
   .section-top (label "Impacto na comunidade", título "Crisópolis em ação") e uma
   <div className="comunidade-grid"> com <figure> + <img width="1200" height="800" loading="lazy"> + <figcaption>. */

export default function App() {
  return (
    <>
      <Intro />
      <Navbar />
      <Hero />
      <Proposito />
      <VideoGallery />
      <Jogos />
      <Ods />
      <Depoimentos />
      <CtaCrisomoeda />
      <Chatbot />
      <FloatingWidget />
      <Footer />
    </>
  );
}
