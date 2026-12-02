import { useEffect, useRef, useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import BrandFloaters from '../components/BrandFloaters.jsx';
import VideoPlayer from '../components/VideoPlayer.jsx';
import VideoPlaylist from '../components/VideoPlaylist.jsx';
import VideoLibrary from '../components/VideoLibrary.jsx';
import { VIDEOS } from '../data/videos.js';
import { LINKS } from '../links';

const FLOATERS = [
  ['10%', '4%', 36, 0.09, '5.7s', '11.7s'],
  ['85%', '8%', 30, 0.08, '0.3s', '7.4s'],
  ['15%', '92%', 40, 0.1, '5.0s', '10.7s'],
  ['75%', '95%', 32, 0.09, '4.0s', '8.5s'],
  ['50%', '2%', 34, 0.08, '3.6s', '10.0s'],
];

/* Central audiovisual: player principal + playlist + biblioteca filtrável.
   O vídeo selecionado vive aqui; os três blocos só leem e escolhem. */
export default function VideoGallery() {
  const [selectedId, setSelectedId] = useState(VIDEOS[0].id);
  const [focusTick, setFocusTick] = useState(0);
  const stageRef = useRef(null);
  const selected = VIDEOS.find((v) => v.id === selectedId) || VIDEOS[0];

  // Escolher na biblioteca leva até o player (rolagem suave, exceto com movimento reduzido)
  const selectFromLibrary = (id) => {
    setSelectedId(id);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    stageRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    setFocusTick((t) => t + 1);
  };

  useEffect(() => {
    if (focusTick === 0) return;
    stageRef.current?.querySelector('[data-vc-focus]')?.focus({ preventScroll: true });
  }, [focusTick]);

  return (
    <section className="cvd-media" id="video">
      {/* Partículas ambiente (o CSS mantém o canvas oculto) */}
      <canvas className="cvd-canvas" id="cvdCanvas"></canvas>
      <div className="cvd-glow-left"></div>
      <div className="cvd-glow-right"></div>
      <BrandFloaters items={FLOATERS} />

      <div className="cvd-media-inner">
        <Reveal className="cvd-header">
          <div className="cvd-eyebrow">
            <span className="cvd-dot"></span>
            Conteúdo audiovisual
          </div>
          <h2 className="cvd-title">O <span className="cvd-accent">Crisoverde</span> em movimento</h2>
          <p className="cvd-subtitle">Conheça nossos projetos, jogos, ações educativas e iniciativas que transformam a sustentabilidade em experiência.</p>
        </Reveal>

        <Reveal className="vc-stage delay-1">
          <div className="vc-grid" ref={stageRef}>
            <VideoPlayer key={selected.id} video={selected} />
            <VideoPlaylist videos={VIDEOS} selectedId={selected.id} onSelect={setSelectedId} />
          </div>
        </Reveal>

        <Reveal className="delay-2">
          <VideoLibrary videos={VIDEOS} selectedId={selected.id} onSelect={selectFromLibrary} />
        </Reveal>

        {/* CTA social */}
        <Reveal className="cvd-cta delay-2">
          <span className="cvd-cta-text">Acompanhe os lançamentos nas redes sociais</span>
          <a href={LINKS.instagram} target="_blank" rel="noopener" className="cvd-cta-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
            @crisoverde
          </a>
          <a href={LINKS.crisomoeda} target="_blank" className="cvd-cta-btn cvd-cta-gold"> Crisomoeda</a>
        </Reveal>
      </div>
    </section>
  );
}
