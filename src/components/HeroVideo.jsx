import { useEffect, useRef, useState } from 'react';

/* Vídeo de fundo do hero (Crisópolis, Crisoman e Crisogirl).
   - Camada decorativa: aria-hidden, sem controles, sem som, não recebe cliques.
   - Um único <video>; o arquivo é escolhido por largura de tela (celular = recorte vertical, mais leve).
   - Sem vídeo (movimento reduzido, economia de dados, conexão 2G, pouca memória) fica só o poster
     (imagem estática definida no CSS, em .hero-bg).
   - Pausa fora da tela e quando a aba fica oculta (o navegador cuida da aba), poupando bateria.
   Estilos: bloco "HERO — vídeo de fundo" em styles/style.css. Arquivos em public/assets/videos e public/assets/img. */
const SRC_DESKTOP = '/assets/videos/hero-crisopolis.mp4';
const SRC_MOBILE = '/assets/videos/hero-crisopolis-mobile.mp4';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function lowResources() {
  const c = navigator.connection;
  if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) return true;
  if (navigator.deviceMemory && navigator.deviceMemory <= 1) return true;
  return false;
}

export default function HeroVideo() {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const [src, setSrc] = useState(null);
  const [playing, setPlaying] = useState(false);

  /* Decide se carrega o vídeo (e qual arquivo) */
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = window.matchMedia('(max-width: 600px)');
    const decide = () => {
      if (reducedMotion() || lowResources()) { setSrc(null); setPlaying(false); return; }
      setSrc(narrow.matches ? SRC_MOBILE : SRC_DESKTOP);
    };
    decide();
    motion.addEventListener('change', decide);
    return () => motion.removeEventListener('change', decide);
  }, []);

  /* Toca só enquanto o hero está visível */
  useEffect(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!src || !video || !wrap || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.05 });
    io.observe(wrap);
    return () => io.disconnect();
  }, [src]);

  return (
    <div className={`hero-bg${playing ? ' is-playing' : ''}`} ref={wrapRef} aria-hidden="true">
      {src && (
        <video
          ref={videoRef}
          className="hero-video"
          src={src}
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
          disablePictureInPicture
          disableRemotePlayback
          onPlaying={() => setPlaying(true)}
          onError={() => setPlaying(false)}
        />
      )}
    </div>
  );
}
