import { forwardRef, type RefObject } from 'react';

interface Props {
  pathRef: RefObject<SVGPathElement>;
}

export const InkPathOverlay = forwardRef<SVGSVGElement, Props>(({ pathRef }, ref) => (
  <svg ref={ref} aria-hidden className="pointer-events-none absolute left-0 top-0 z-[-1] overflow-hidden" width="100%" height="0">
    <path ref={pathRef} fill="none" stroke="var(--line-orange)" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0 }} />
  </svg>
));
InkPathOverlay.displayName = 'InkPathOverlay';
