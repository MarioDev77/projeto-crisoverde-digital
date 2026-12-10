/* Três pessoas: balançam em ritmos diferentes e a linha de conexão se desenha. */
export default function ImpactoSocial() {
  return (
    <>
      <path className="ci-imp-link" d="M26 77c20-17 56-17 76 0" stroke="#B78AE8" strokeWidth="4" strokeLinecap="round" />
      <g className="ci-imp-person ci-imp-p1" fill="#8B42C8"><circle cx="31" cy="39" r="15" /><path d="M7 105c0-19 10-31 24-31s24 12 24 31v7H7v-7Z" /></g>
      <g className="ci-imp-person ci-imp-p2" fill="#6724A8"><circle cx="64" cy="27" r="17" /><path d="M36 104c0-23 12-38 28-38s28 15 28 38v8H36v-8Z" /></g>
      <g className="ci-imp-person ci-imp-p3" fill="#A66AE0"><circle cx="97" cy="39" r="15" /><path d="M73 105c0-19 10-31 24-31s24 12 24 31v7H73v-7Z" /></g>
      <path d="m64 5 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" fill="#D9B7FF" />
    </>
  );
}
