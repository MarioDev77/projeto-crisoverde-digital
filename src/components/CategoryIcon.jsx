/* Ícones animáveis das 5 categorias (SVGs originais do pacote crisoverde-svg-icons,
   mesmas formas, cores e animações). Inline para permitir controle por hover, clique e estado ativo.
   As animações ficam em src/styles/category-icons.css e disparam por:
   :hover no ícone, hover na tag (.ptag) ou a classe .is-animating no elemento pai (.ci-host). */

const ICONS = {
  reciclagem: (
    <>
      <g className="ci-rec-arrows" fill="#087A3D">
        <path d="m55.2 12.5 9.5 16.4-8.4 4.9-4.8-8.3-7.8 13.6-10.1-5.8 12.8-22.1c1.9-3.3 6.9-2.6 8.8 1.3Z" />
        <path d="m70.4 14.1 12.7 22-10.1 5.8-7.7-13.3-4.9 8.4-8.4-4.9 9.6-16.5c1.9-3.2 6.9-3.4 8.8-1.5Z" opacity=".82" />
        <path d="m111.2 70.1-19 32.9c-1.9 3.3-6.6 4.1-8.7.5l-9.7-16.7 8.5-4.9 4.8 8.3 13.8-23.9 10.3 3.8Z" />
        <path d="m112.8 60.5-19.1 33-10.1-5.8 7.8-13.5h-9.7v-9.8h27.1c3.8 0 5.9-1.2 4 6.1Z" opacity=".82" />
        <path d="m18.8 58.8 19.1-33 10.1 5.8-7.8 13.5h9.7v9.8H22.8c-3.8 0-5.9 1.2-4-6.1Z" />
        <path d="m16.5 68.2 19.1-33 10.1 5.8-7.8 13.5h27.5v11.6H20.5c-3.8 0-5.9 1.2-4-6.1Z" opacity=".82" />
      </g>
      <g className="ci-rec-spark" fill="#B9F5C9">
        <path d="M64 3 67 11 75 14 67 17 64 25 61 17 53 14 61 11Z" />
        <circle cx="111" cy="29" r="4" />
        <circle cx="17" cy="101" r="3" />
      </g>
    </>
  ),
  educacao: (
    <>
      <path d="M13 29c18-8 34-5 51 7v76c-17-12-33-15-51-7V29Z" fill="#D8F7E2" stroke="#087A3D" strokeWidth="5" strokeLinejoin="round" />
      <path d="M115 29c-18-8-34-5-51 7v76c17-12 33-15 51-7V29Z" fill="#B9EBC9" stroke="#087A3D" strokeWidth="5" strokeLinejoin="round" />
      <g className="ci-edu-left" stroke="#29965A" strokeWidth="4" strokeLinecap="round">
        <path d="M25 46c10-3 19-1 28 4M25 60c10-3 19-1 28 4M25 74c10-3 19-1 28 4" />
      </g>
      <g className="ci-edu-right" stroke="#29965A" strokeWidth="4" strokeLinecap="round">
        <path d="M103 46c-10-3-19-1-28 4M103 60c-10-3-19-1-28 4M103 74c-10-3-19-1-28 4" />
      </g>
      <path d="M64 36v77" stroke="#087A3D" strokeWidth="5" strokeLinecap="round" />
      <path d="m17 18 4 8 8 4-8 4-4 8-4-8-8-4 8-4 4-8Z" fill="#F2C94C" />
    </>
  ),
  sustentabilidade: (
    <>
      <g className="ci-sus-stem">
        <path d="M64 111c-1-24 1-48 0-76" stroke="#126A85" strokeWidth="7" strokeLinecap="round" />
        <path className="ci-sus-leaf-l" d="M64 83C43 82 28 69 26 49c20-2 35 9 38 34Z" fill="#2A9D8F" stroke="#126A85" strokeWidth="3" strokeLinejoin="round" />
        <path className="ci-sus-leaf-r" d="M65 64c2-22 17-37 39-38 1 21-13 37-39 38Z" fill="#64C7A5" stroke="#126A85" strokeWidth="3" strokeLinejoin="round" />
        <path d="M64 111c-13-2-24-1-36 4M64 111c13-2 24-1 36 4" stroke="#126A85" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="M16 23c5-7 10-7 15 0-5 7-10 7-15 0Z" fill="#A8E6CF" />
      <circle cx="107" cy="91" r="4" fill="#A8E6CF" />
    </>
  ),
  gamificacao: (
    <>
      <g className="ci-gam-controller">
        <path d="M37 36h54c10 0 17 7 20 18l8 32c3 13-11 22-21 14L82 85H46L30 100C20 108 6 99 9 86l8-32c3-11 10-18 20-18Z" fill="#F7A13B" stroke="#A94F0A" strokeWidth="5" strokeLinejoin="round" />
        <path d="M42 51v25M29.5 63.5h25" stroke="#8F430C" strokeWidth="7" strokeLinecap="round" />
        <g className="ci-gam-buttons">
          <circle cx="88" cy="56" r="7" fill="#8D36C7" />
          <circle cx="102" cy="69" r="7" fill="#F7D154" />
          <circle cx="75" cy="70" r="7" fill="#2B8F68" />
        </g>
        <path d="M60 93h8" stroke="#A94F0A" strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="m18 20 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" fill="#F7D154" />
    </>
  ),
  impacto: (
    <>
      <path className="ci-imp-link" d="M26 77c20-17 56-17 76 0" stroke="#B78AE8" strokeWidth="4" strokeLinecap="round" />
      <g className="ci-imp-person ci-imp-p1" fill="#8B42C8"><circle cx="31" cy="39" r="15" /><path d="M7 105c0-19 10-31 24-31s24 12 24 31v7H7v-7Z" /></g>
      <g className="ci-imp-person ci-imp-p2" fill="#6724A8"><circle cx="64" cy="27" r="17" /><path d="M36 104c0-23 12-38 28-38s28 15 28 38v8H36v-8Z" /></g>
      <g className="ci-imp-person ci-imp-p3" fill="#A66AE0"><circle cx="97" cy="39" r="15" /><path d="M73 105c0-19 10-31 24-31s24 12 24 31v7H73v-7Z" /></g>
      <path d="m64 5 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" fill="#D9B7FF" />
    </>
  ),
};

/* `playing` liga a animação (is-animating); `replayKey` remonta o ícone para reiniciar as animações de uma só execução.
   O ícone é decorativo: o rótulo da categoria já está no texto ao lado. */
export default function CategoryIcon({ name, playing = false, replayKey = 0, className = '' }) {
  const art = ICONS[name];
  if (!art) return null;
  return (
    <span key={replayKey} className={`ci-host ci-${name}${playing ? ' is-animating' : ''} ${className}`.trim()}>
      <svg viewBox="0 0 128 128" fill="none" aria-hidden="true" focusable="false">{art}</svg>
    </span>
  );
}
