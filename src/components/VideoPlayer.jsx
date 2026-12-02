import { useState } from 'react';
import { LINKS } from '../links';
import { isSafeLocalVideoPath } from '../data/videos.js';

const PlayIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3" /></svg>
);

/* Player principal 16:9. Começa sempre como capa (sem autoplay); o <video> real só é criado
   depois do clique em play, então nenhum arquivo de vídeo é baixado antes disso.
   O pai usa key={video.id}: ao trocar de vídeo o player recomeça pela capa. */
export default function VideoPlayer({ video }) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const playable = isSafeLocalVideoPath(video.src);

  let content;
  if (!playable) {
    content = (
      <div className="vc-soon">
        <span className="vc-soon-icon" aria-hidden="true"><PlayIcon size={26} /></span>
        <p className="vc-soon-title">Vídeo em breve!</p>
        <p className="vc-soon-sub">{video.title}: {video.desc}. Acompanhe nosso Instagram para não perder o lançamento.</p>
        <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="vc-ig">@crisoverde no Instagram</a>
      </div>
    );
  } else if (playing) {
    content = failed ? (
      <div className="vc-soon">
        <p className="vc-soon-title">Não foi possível carregar o vídeo</p>
        <p className="vc-soon-sub">Verifique sua conexão e tente novamente.</p>
        <button type="button" className="vc-ig" onClick={() => setFailed(false)}>Tentar novamente</button>
      </div>
    ) : (
      <video
        className="vc-video"
        controls
        autoPlay
        playsInline
        preload="auto"
        poster={video.posterHd}
        aria-label={video.title}
        onError={() => setFailed(true)}
      >
        <source src={video.src} type="video/mp4" />
      </video>
    );
  } else {
    content = (
      <button type="button" className="vc-cover" data-vc-focus onClick={() => setPlaying(true)} aria-label={`Reproduzir vídeo: ${video.title}`}>
        <img src={video.posterHd} alt="" width="1280" height="720" decoding="async" />
        <span className="vc-cover-shade" />
        <span className="vc-play"><PlayIcon size={30} /></span>
        <span className="vc-cover-info">
          <span className="vc-meta-row">
            <span className="vc-pill">{video.category}</span>
            <span className="vc-dur-chip">{video.duration}</span>
          </span>
          <span className="vc-cover-title">{video.title}</span>
          <span className="vc-cover-desc">{video.desc}</span>
        </span>
      </button>
    );
  }

  return <div className="vc-player vc-swap">{content}</div>;
}
