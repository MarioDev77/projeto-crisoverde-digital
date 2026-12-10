import { useId } from 'react';
import Reciclagem from './Reciclagem.jsx';
import Educacao from './Educacao.jsx';
import Sustentabilidade from './Sustentabilidade.jsx';
import Gamificacao from './Gamificacao.jsx';
import ImpactoSocial from './ImpactoSocial.jsx';
import './category-icons.css';

/* Ícones animáveis das 5 categorias (SVGs do pacote crisoverde-svg-icons), inline para controle por estado.
   - `playing`: aplica .is-animating no elemento pai do SVG, que liga as animações (ver category-icons.css).
   - `replayKey`: mudar o valor remonta o ícone e reinicia as animações de uma execução.
   O ícone é decorativo (aria-hidden): o nome da categoria já está no texto ao lado. */
const ART = {
  reciclagem: Reciclagem,
  educacao: Educacao,
  sustentabilidade: Sustentabilidade,
  gamificacao: Gamificacao,
  impacto: ImpactoSocial,
};

export default function CategoryIcon({ name, playing = false, replayKey = 0 }) {
  const uid = `ci-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const Art = ART[name];
  if (!Art) return null;
  return (
    <span key={replayKey} className={`ci-host${playing ? ' is-animating' : ''}`}>
      <svg viewBox="0 0 128 128" fill="none" aria-hidden="true" focusable="false">
        <Art uid={uid} />
      </svg>
    </span>
  );
}
