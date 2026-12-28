import { useEffect, useRef } from 'react';
import { inkStore } from '../hooks/inkStore';
import { penTilt } from './penMotion';

/** Flat SVG pen for browsers without WebGL. Nib tip is at the bottom centre. */
export function PenFallback() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const el = ref.current;
      if (el) {
        const s = window.innerWidth <= 768 ? 0.55 : 1;
        el.style.visibility = inkStore.ready && !inkStore.hidden ? 'visible' : 'hidden';
        el.style.transform = `translate(${inkStore.x - window.scrollX - 14}px, ${inkStore.y - window.scrollY - 250}px) rotate(${penTilt()}rad) scale(${s})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <svg ref={ref} aria-hidden width="28" height="250" viewBox="0 0 28 250" className="pointer-events-none fixed left-0 top-0 z-40" style={{ transformOrigin: '14px 250px', filter: 'drop-shadow(8px 8px 8px rgba(15,20,35,0.12))' }}>
      <rect x="2" y="2" width="24" height="158" rx="11" fill="#0F1D4A" />
      <rect x="7" y="8" width="3" height="146" rx="1.5" fill="#fff" opacity="0.35" />
      <rect x="2" y="158" width="24" height="7" fill="#C9CED8" />
      <path d="M4 165h20l-4 40H8z" fill="#162247" />
      <rect x="7" y="204" width="14" height="4" fill="#C9CED8" />
      <path d="M8 208h12c4 14 2 20-6 42-8-22-10-28-6-42z" fill="#D8DCE3" />
      <path d="M14 226v23" stroke="#2B303C" />
      <circle cx="14" cy="224" r="2" fill="#141824" />
      <circle cx="14" cy="249" r="1.6" fill="#0E1F54" />
    </svg>
  );
}
