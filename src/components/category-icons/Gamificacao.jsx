/* Controle: inclina e os botões pressionam. */
export default function Gamificacao() {
  return (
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
  );
}
