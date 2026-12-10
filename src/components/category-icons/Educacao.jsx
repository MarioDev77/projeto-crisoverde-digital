/* Livro aberto: a folha inteira da direita (contorno, preenchimento e linhas, num único grupo .ci-edu-flip) vira em torno da lombada.
   `uid` deixa os ids dos gradientes únicos por instância (o ícone aparece na tag e no card ao mesmo tempo). */
export default function Educacao({ uid }) {
  const PAGE = 'M115 29.5C97.5 22.5 80.5 25.5 64 37.2V111C81 99.5 98 96.5 115 104V29.5Z';
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-lp`} x1="14" y1="30" x2="63" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E9FAEE" />
          <stop offset="1" stopColor="#C8F0D4" />
        </linearGradient>
        <linearGradient id={`${uid}-rp`} x1="64" y1="28" x2="115" y2="111" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DDF7E5" />
          <stop offset="1" stopColor="#AEE5C1" />
        </linearGradient>
      </defs>
      {/* página esquerda fixa */}
      <path d="M13 29.5C30.5 22.5 47.5 25.5 64 37.2V111C47 99.5 30 96.5 13 104V29.5Z" fill={`url(#${uid}-lp)`} stroke="#087A3D" strokeWidth="4.5" strokeLinejoin="round" />
      {/* folha de baixo, visível durante a virada */}
      <path d={PAGE} fill="#EAF9EE" stroke="#5CB77D" strokeWidth="3" strokeLinejoin="round" />
      <g stroke="#91D4A7" strokeWidth="3.3" strokeLinecap="round" opacity=".8">
        <path d="M103 48C94 45 83 46 74 51" />
        <path d="M103 63C94 60 83 61 74 66" />
        <path d="M103 78C94 75 83 76 74 81" />
      </g>
      {/* folha que vira */}
      <g className="ci-edu-flip">
        <path d={PAGE} fill={`url(#${uid}-rp)`} stroke="#087A3D" strokeWidth="4.5" strokeLinejoin="round" />
        <g stroke="#29965A" strokeWidth="4" strokeLinecap="round">
          <path d="M103 48C94 45 83 46 74 51" />
          <path d="M103 63C94 60 83 61 74 66" />
          <path d="M103 78C94 75 83 76 74 81" />
        </g>
        <path d="M109 34C96 30 82 32 69 40" stroke="#F4FFF6" strokeWidth="2.5" strokeLinecap="round" opacity=".85" />
      </g>
      {/* linhas da esquerda, lombada e base: estáveis */}
      <g stroke="#29965A" strokeWidth="4" strokeLinecap="round">
        <path d="M25 48C34 45 45 46 54 51" />
        <path d="M25 63C34 60 45 61 54 66" />
        <path d="M25 78C34 75 45 76 54 81" />
      </g>
      <path d="M64 37V111" stroke="#087A3D" strokeWidth="5" strokeLinecap="round" />
      <path d="M19 107C35 102 49 105 64 115C79 105 93 102 109 107" stroke="#087A3D" strokeWidth="3.5" strokeLinecap="round" opacity=".75" />
      <path d="M17 13L21 22L30 26L21 30L17 39L13 30L4 26L13 22L17 13Z" fill="#F2C94C" />
    </>
  );
}
