const ThumbFallback = () => (
  <span className="vc-thumb-fallback" aria-hidden="true">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg>
  </span>
);

export { ThumbFallback };

/* Playlist vertical: rolagem própria (a altura acompanha o player no desktop). */
export default function VideoPlaylist({ videos, selectedId, onSelect }) {
  return (
    <aside className="vc-playlist" aria-label="Playlist de vídeos">
      <div className="vc-playlist-box">
        <div className="vc-playlist-head">
          <span>Playlist</span>
          <span>{videos.length} vídeos</span>
        </div>
        <ol className="vc-playlist-list">
          {videos.map((v, i) => {
            const selected = v.id === selectedId;
            return (
              <li key={v.id}>
                <button
                  type="button"
                  className={`vc-item${selected ? ' is-selected' : ''}`}
                  aria-current={selected ? 'true' : undefined}
                  aria-label={`${i + 1}. ${v.listTitle || v.title}, ${v.category}, ${v.duration}${selected ? ' (selecionado)' : ''}`}
                  onClick={() => onSelect(v.id)}
                >
                  <span className="vc-item-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="vc-item-thumb">
                    {v.poster ? <img src={v.poster} alt="" width="500" height="281" loading="lazy" decoding="async" /> : <ThumbFallback />}
                    <span className="vc-dur">{v.duration}</span>
                  </span>
                  <span className="vc-item-info">
                    <span className="vc-cat">{v.category}</span>
                    <span className="vc-item-title">{v.listTitle || v.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </aside>
  );
}
