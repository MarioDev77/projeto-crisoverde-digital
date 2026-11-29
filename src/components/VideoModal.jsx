import { useEffect, useRef } from 'react';
import { LINKS } from '../links';

/* Modal de vídeo. Estado (aberto/conteúdo) fica em sections/VideoGallery.jsx.
   mode: 'intro' (conteúdo inicial) | 'video' | 'soon' (vídeo em breve) | 'empty' (após fechar) */
export default function VideoModal({ open, mode, src, title, desc, onClose }) {
  const modalRef = useRef(null);
  const closeRef = useRef(null);
  const videoRef = useRef(null);

  /* Abre: trava a rolagem do fundo e foca o botão fechar. Fecha: pausa o vídeo e libera a rolagem. */
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      closeRef.current?.focus();
    } else {
      videoRef.current?.pause();
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  /* Esc fecha; Tab fica preso dentro do modal */
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key === 'Tab') {
        const f = [...modalRef.current.querySelectorAll('button, a[href], video[controls]')]
          .filter((el) => el.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  let player = null;
  if (mode === 'video') {
    player = (
      <video
        key={src}
        ref={videoRef}
        controls
        autoPlay
        playsInline
        preload="metadata"
        style={{ width: '100%', height: '100%', borderRadius: 8, background: '#000' }}
      >
        <source src={src} type="video/mp4" />
      </video>
    );
  } else if (mode === 'soon' || mode === 'intro') {
    player = (
      <div className="cvd-modal-placeholder">
        <span style={{ fontSize: '3rem' }}>{mode === 'soon' ? '▶' : ''}</span>
        <p className="cvd-modal-coming">{mode === 'soon' ? 'Vídeo em breve!' : 'Vídeo institucional em breve!'}</p>
        <p className="cvd-modal-sub">Acompanhe nosso Instagram para não perder o lançamento.</p>
        <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="cvd-modal-ig">@crisoverde no Instagram</a>
      </div>
    );
  }

  return (
    <div
      ref={modalRef}
      className={`cvd-modal${open ? ' open' : ''}`}
      id="cvdModal"
      role="dialog"
      aria-modal="true"
      aria-label="Player de vídeo"
    >
      <div className="cvd-modal-backdrop" id="cvdModalBackdrop" onClick={onClose}></div>
      <div className="cvd-modal-box">
        <button ref={closeRef} className="cvd-modal-close" id="cvdModalClose" aria-label="Fechar" onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </button>
        <div className="cvd-modal-player" id="cvdModalPlayer">{player}</div>
        <div className="cvd-modal-meta" id="cvdModalMeta">
          <h4 id="cvdModalTitle">{title}</h4>
          <p id="cvdModalDesc">{desc}</p>
        </div>
      </div>
    </div>
  );
}
