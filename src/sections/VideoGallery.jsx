import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import BrandFloaters from '../components/BrandFloaters.jsx';
import VideoModal from '../components/VideoModal.jsx';
import { posterInstitucional, posterRoteiro1, posterRoteiro2 } from '../assets';
import { LINKS } from '../links';

/* Vídeos ficam em public/assets/videos (servidos por URL fixa; não passam pelo bundler) */
const MAIN_VIDEO = {
  src: '/assets/videos/crisoman-crisogril.mp4',
  title: 'Vídeo Institucional',
  desc: 'Conheça o projeto Crisoverde Digital',
};

const SIDE_VIDEOS = [
  {
    src: '/assets/videos/roteiro_parte_1.mp4',
    title: 'Roteiro · Parte 1',
    desc: 'Primeira parte do roteiro do projeto Crisoverde',
    duration: '0:39',
    category: ' Roteiro',
    color: '#3ECF8E',
    poster: posterRoteiro1,
  },
  {
    src: '/assets/videos/roteiro_2.mp4',
    title: 'Roteiro · Parte 2',
    desc: 'Segunda parte do roteiro do projeto Crisoverde',
    duration: '0:39',
    category: ' Roteiro',
    color: '#F0C060',
    categoryColor: '#F0C060',
    poster: posterRoteiro2,
  },
  {
    src: '',   // sem vídeo ainda: o modal mostra "Vídeo em breve!"
    title: 'Depoimentos da Comunidade',
    desc: 'Alunos e professores falam sobre o impacto real',
    listTitle: 'Voz da Comunidade',
    duration: 'Em breve',
    category: ' Depoimentos',
    color: '#60C0F0',
    categoryColor: '#60C0F0',
  },
];

const FLOATERS = [
  ['10%', '4%', 36, 0.09, '5.7s', '11.7s'],
  ['85%', '8%', 30, 0.08, '0.3s', '7.4s'],
  ['15%', '92%', 40, 0.1, '5.0s', '10.7s'],
  ['75%', '95%', 32, 0.09, '4.0s', '8.5s'],
  ['50%', '2%', 34, 0.08, '3.6s', '10.0s'],
];

/* Só permite caminhos locais .mp4 — bloqueia qualquer tentativa de injetar uma fonte de vídeo externa. */
function isSafeLocalVideoPath(path) {
  if (typeof path !== 'string' || !path) return false;
  if (/^https?:\/\//i.test(path)) return false;   // sem URLs absolutas/externas
  if (path.includes('..')) return false;          // sem path traversal
  return /^[a-z0-9/_\-. ]+\.mp4$/i.test(path.trim());
}

const INITIAL_MODAL = {
  open: false,
  mode: 'intro',
  src: '',
  title: 'Vídeo Institucional',
  desc: 'CRISOMAN + CRISOGIRL apresentam o projeto',
};

const PlayIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="white"><polygon points="6 3 20 12 6 21 6 3" /></svg>
);

export default function VideoGallery() {
  const [modal, setModal] = useState(INITIAL_MODAL);
  const lastFocus = useRef(null);
  const clearTimer = useRef(0);

  const openModal = (video) => {
    window.clearTimeout(clearTimer.current);
    lastFocus.current = document.activeElement;
    setModal({
      open: true,
      mode: isSafeLocalVideoPath(video.src) ? 'video' : 'soon',
      src: video.src,
      title: video.title || 'Vídeo',
      desc: video.desc || '',
    });
  };

  const closeModal = useCallback(() => {
    setModal((m) => (m.open ? { ...m, open: false } : m));
    lastFocus.current?.focus?.();
    // remove o player depois da animação de saída do modal
    clearTimer.current = window.setTimeout(() => {
      setModal((m) => (m.open ? m : { ...m, mode: 'empty', src: '' }));
    }, 300);
  }, []);

  useEffect(() => () => window.clearTimeout(clearTimer.current), []);

  return (
    <>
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
              Universo Audiovisual
            </div>
            <h2 className="cvd-title">Conheça o <span className="cvd-accent">Crisoverde</span><br />em movimento</h2>
            <p className="cvd-subtitle">Vídeo institucional, gameplay, Crisomoeda e depoimentos — tudo em um só lugar.</p>
          </Reveal>

          <Reveal className="cvd-grid delay-1">

            {/* Vídeo principal */}
            <div className="cvd-main" id="cvdMain">
              <div className="cvd-main-thumb" onClick={() => openModal(MAIN_VIDEO)}>
                <div className="cvd-main-overlay"></div>
                <div
                  className="cvd-main-bg"
                  style={{ backgroundImage: `url("${posterInstitucional}")`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                >
                  <div className="cvd-main-particles">
                    <div className="cvd-p"></div><div className="cvd-p"></div><div className="cvd-p"></div>
                    <div className="cvd-p"></div><div className="cvd-p"></div>
                  </div>
                </div>
                <div className="cvd-main-info">
                  <div className="cvd-main-badge"> Disponível</div>
                  <h3 className="cvd-main-vtitle">Vídeo Institucional</h3>
                  <p className="cvd-main-vdesc">CRISOMAN + CRISOGIRL apresentam a missão do projeto e o impacto na comunidade de Crisópolis.</p>
                </div>
                <button className="cvd-play-btn" aria-label="Reproduzir vídeo">
                  <div className="cvd-play-ring"></div>
                  <PlayIcon size={28} />
                </button>
                <div className="cvd-main-duration">1:10</div>
              </div>
            </div>

            {/* Miniaturas laterais */}
            <div className="cvd-sidebar">
              {SIDE_VIDEOS.map((video) => (
                <div
                  key={video.title}
                  className="cvd-thumb"
                  role="button"
                  tabIndex={0}
                  aria-label={`Reproduzir: ${video.title}`}
                  onClick={() => openModal(video)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(video); }
                  }}
                >
                  <div className="cvd-thumb-visual">
                    <div
                      className="cvd-thumb-bg"
                      style={{
                        '--th-color': `${video.color}20`,
                        ...(video.poster && {
                          backgroundImage: `url("${video.poster}")`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                        }),
                      }}
                    >
                      {!video.poster && <span className="cvd-thumb-emoji"></span>}
                    </div>
                    <button className="cvd-thumb-play" aria-label="Reproduzir">
                      <PlayIcon size={14} />
                    </button>
                    <span className="cvd-thumb-dur">{video.duration}</span>
                  </div>
                  <div className="cvd-thumb-info">
                    <span className="cvd-thumb-cat" style={video.categoryColor ? { color: video.categoryColor } : undefined}>{video.category}</span>
                    <p className="cvd-thumb-title">{video.listTitle || video.title}</p>
                  </div>
                </div>
              ))}
            </div>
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

      <VideoModal {...modal} onClose={closeModal} />
    </>
  );
}
