import { brasao } from '../assets';

/* Brasões decorativos flutuantes. Cada item: [top, left, largura(px), opacidade, delay, duração]. */
export default function BrandFloaters({ items, style }) {
  return (
    <div className="brand-floaters" aria-hidden="true">
      {items.map(([top, left, width, opacity, delay, duration], i) => (
        <img
          key={i}
          src={brasao}
          alt=""
          className="bf-item"
          style={{ top, left, width, opacity, animationDelay: delay, animationDuration: duration, ...style }}
        />
      ))}
    </div>
  );
}
