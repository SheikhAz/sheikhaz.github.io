import { useEffect, useRef } from 'react';
import { inkStore } from '../hooks/inkStore';
import { penTilt } from './penMotion';

/** Flat SVG brush for browsers without WebGL. Brush tip is at the bottom centre. */
export function PenFallback() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const el = ref.current;
      if (el) {
        const s = window.innerWidth <= 768 ? 0.55 : 1;
        el.style.visibility = inkStore.ready ? 'visible' : 'hidden';
        el.style.transform = `translate(${inkStore.x - window.scrollX - 14}px, ${inkStore.y - window.scrollY - 288}px) rotate(${penTilt()}rad) scale(${s})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <svg ref={ref} aria-hidden width="28" height="288" viewBox="0 0 28 288" className="pointer-events-none fixed left-0 top-0 z-40" style={{ transformOrigin: '14px 288px', filter: 'drop-shadow(8px 8px 8px rgba(15,20,35,0.12))' }}>
      {/* handle */}
      <path d="M14 1c2 0 3 3 4 8 3 24 6 52 6 77 0 25-4 52-4.5 80h-11C8 138 4 111 4 86 4 61 7 33 10 9c1-5 2-8 4-8z" fill="#5B616B" />
      <rect x="12.8" y="86" width="2.4" height="46" fill="#14161B" />
      {/* ferrule */}
      <path d="M7.5 166h13l-.6 30v16H8.1v-16z" fill="#D5D9E0" />
      <path d="M7.7 193h12.6M7.8 197h12.4M8.1 210h11.8" stroke="#9097A3" />
      {/* sword-liner hair */}
      <path d="M8.4 212h11.200c2 12 2 24-.6 38-1.8 12-4 24-5 38-2-10-8-21-10-34-1.6-14 1.4-29 4.4-42z" fill="#3D281D" />
    </svg>
  );
}
