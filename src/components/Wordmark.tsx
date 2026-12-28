import { FRONT, GLYPHS, VIEW, WEAVE } from '../data/wordmark';

/**
 * Tall condensed lettering with an orange line woven through it.
 * Every `data-stroke` is traced by the pen in DOM order; the orange line is last,
 * so the pen parks at its end and the page-long line carries on from there.
 */
export function Wordmark() {
  let stroke = 0;
  const letters = GLYPHS.map((contours) => {
    stroke += contours.length;
    return { contours, doneAt: stroke - 1 };
  });
  const orange = { fill: 'none', stroke: 'var(--line-orange)', strokeWidth: 9, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

  return (
    <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} role="img" aria-label="portfolio" className="block w-full overflow-visible">
      <defs>
        <clipPath id="weave-front">
          {FRONT.map(([x, width]) => <rect key={x} x={x} y={VIEW.y} width={width} height={VIEW.h} />)}
        </clipPath>
      </defs>

      {/* painted under the letters, but traced last (data-last) */}
      <path data-stroke data-last d={WEAVE} {...orange} style={{ opacity: 0 }} />

      {/* solid letters fade in once the nib has finished each outline */}
      {letters.map((l, i) => (
        <path key={i} data-fill={l.doneAt} d={l.contours.join('')} fill="var(--type-black)" style={{ opacity: 0, transition: 'opacity 0.3s' }} />
      ))}
      {letters.flatMap((l, i) =>
        l.contours.map((d, j) => <path key={`${i}-${j}`} data-stroke d={d} fill="none" stroke="var(--type-black)" strokeWidth={2.5} style={{ opacity: 0 }} />),
      )}

      {/* same line again, clipped, so it passes over some letters and under others */}
      <path data-mirror d={WEAVE} {...orange} clipPath="url(#weave-front)" style={{ opacity: 0 }} />
    </svg>
  );
}
