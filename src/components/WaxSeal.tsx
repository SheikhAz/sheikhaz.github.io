/** Scalloped, slightly irregular blob outline. */
const outline = (() => {
  const n = 18;
  const jitter = [0, 1.4, -0.8, 0.6, 2, -1, 0.3, 1.1, -1.4, 0.8, 0, 1.8, -0.6, 0.9, -1.2, 1.5, 0.2, -0.4];
  const pt = (i: number, r: number) => {
    const a = (i / n) * Math.PI * 2;
    return `${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`;
  };
  let d = `M ${pt(0, 43 + jitter[0])}`;
  for (let i = 0; i < n; i++) d += ` Q ${pt(i + 0.5, 50 + jitter[i])} ${pt(i + 1, 43 + jitter[(i + 1) % n])}`;
  return `${d} Z`;
})();

export function WaxSeal() {
  return (
    <svg viewBox="0 0 100 100" className="h-24 w-24 overflow-visible" aria-hidden style={{ filter: 'drop-shadow(0 6px 8px rgba(15,20,35,0.12)) drop-shadow(0 2px 2px rgba(60,8,8,0.25))' }}>
      <defs>
        <radialGradient id="wax" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="var(--wax-highlight)" />
          <stop offset="0.45" stopColor="var(--wax-base)" />
          <stop offset="1" stopColor="#861617" />
        </radialGradient>
      </defs>
      <path d={outline} fill="url(#wax)" />
      <circle cx="50" cy="50" r="30" fill="var(--wax-base)" stroke="var(--wax-recess)" strokeWidth="3.500" />
      <path d="M24 42 C28 28 40 18 56 19" fill="none" stroke="var(--wax-highlight)" strokeWidth="3" strokeLinecap="round" />
      <path d="M74 63 C68 75 57 81 45 79" fill="none" stroke="var(--wax-highlight)" strokeWidth="1.500" strokeLinecap="round" opacity="0.7" />
      <g fontFamily="'Instrument Serif', Georgia, serif" fontStyle="italic" fontSize="50" textAnchor="middle">
        <text x="49" y="64" fill="var(--wax-recess)">a</text>
        <text x="47.800" y="62.600" fill="var(--wax-highlight)">a</text>
        <text x="48.500" y="63.300" fill="var(--wax-base)">a</text>
      </g>
    </svg>
  );
}
