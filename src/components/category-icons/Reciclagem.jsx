/* Símbolo de reciclagem: as 3 setas formam UMA peça (.ci-rec-mark) que gira 360° inteira. */
const ARROW = (
  <>
    <path d="M25 68 C25 50 39 33 59 27" fill="none" stroke="#16834B" strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M86 22 L62 14 L68 39 Z" />
  </>
);

export default function Reciclagem() {
  return (
    <g className="ci-rec-mark" fill="#16834B">
      <g>{ARROW}</g>
      <g transform="rotate(120 64 64)">{ARROW}</g>
      <g transform="rotate(240 64 64)">{ARROW}</g>
    </g>
  );
}
