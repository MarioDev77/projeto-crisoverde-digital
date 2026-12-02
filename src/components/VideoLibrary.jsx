import { useState } from 'react';
import { CATEGORIES } from '../data/videos.js';
import { ThumbFallback } from './VideoPlaylist.jsx';

const FILTERS = ['Todos', ...CATEGORIES];

/* "Explore nossos conteúdos": grade filtrável. Só lista os vídeos que existem;
   categorias sem conteúdo continuam no filtro e mostram um aviso honesto. */
export default function VideoLibrary({ videos, selectedId, onSelect }) {
  const [filter, setFilter] = useState('Todos');
  const countOf = (f) => (f === 'Todos' ? videos.length : videos.filter((v) => v.category === f).length);
  const shown = filter === 'Todos' ? videos : videos.filter((v) => v.category === filter);

  return (
    <section className="vc-library" aria-labelledby="vc-lib-title">
      <div className="vc-lib-head">
        <h3 className="vc-lib-title" id="vc-lib-title">Explore nossos conteúdos</h3>
        <div className="vc-filters" role="group" aria-label="Filtrar vídeos por categoria">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={`vc-chip${countOf(f) === 0 ? ' is-empty' : ''}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}<small>{countOf(f)}</small>
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {shown.length === 0 ? `Nenhum vídeo em ${filter}.` : `${shown.length} ${shown.length === 1 ? 'vídeo' : 'vídeos'} em ${filter}.`}
      </p>

      {shown.length === 0 ? (
        <p className="vc-empty">Ainda não há vídeos em “{filter}”. Quando forem publicados, aparecerão aqui.</p>
      ) : (
        <ul className="vc-cards">
          {shown.map((v, i) => {
            const selected = v.id === selectedId;
            return (
              <li key={v.id} style={{ '--i': i }}>
                <button
                  type="button"
                  className={`vc-card${selected ? ' is-selected' : ''}`}
                  aria-current={selected ? 'true' : undefined}
                  aria-label={`${v.listTitle || v.title}, ${v.category}, ${v.duration}`}
                  onClick={() => onSelect(v.id)}
                >
                  <span className="vc-card-media">
                    {v.poster ? <img src={v.poster} alt="" width="500" height="281" loading="lazy" decoding="async" /> : <ThumbFallback />}
                    <span className="vc-card-play" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24"><polygon points="6 3 20 12 6 21 6 3" /></svg>
                    </span>
                    <span className="vc-dur">{v.duration}</span>
                  </span>
                  <span className="vc-card-body">
                    <span className="vc-cat">{v.category}</span>
                    <span className="vc-card-title">{v.listTitle || v.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
