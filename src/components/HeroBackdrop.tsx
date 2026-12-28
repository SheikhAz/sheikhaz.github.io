/** Grainy orange and blue globes with a tilted orbit and two sparkles. */
const sparkle = 'M0-22C2-6 6-2 22 0 6 2 2 6 0 22-2 6-6 2-22 0-6-2-2-6 0-22Z';

export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 aspect-[10/7] w-[116%] -translate-x-1/2 -translate-y-1/2 min-[769px]:w-[86%]">
      <div className="globe globe-orange left-[18%] top-[30%] w-[35%]" />
      <div className="globe globe-blue left-[40%] top-[9%] w-[45%]" />
      <svg viewBox="0 0 1000 700" className="absolute inset-0 h-full w-full overflow-visible">
        <g transform="rotate(-20 500 350)">
          <ellipse cx="500" cy="350" rx="345" ry="128" fill="none" stroke="var(--type-black)" strokeWidth="1.6" />
          <path d={sparkle} fill="var(--type-black)" transform="translate(792 282) rotate(20) scale(1.25)" />
          <path d={sparkle} fill="var(--type-black)" transform="translate(208 418) rotate(20)" />
        </g>
      </svg>
    </div>
  );
}
