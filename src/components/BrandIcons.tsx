import type { ToolIcon } from '../data/portfolio';

export function BrandIcon({ icon }: { icon: ToolIcon }) {
  const common = { viewBox: '0 0 48 48', className: 'h-9 w-9', 'aria-hidden': true } as const;
  switch (icon) {
    case 'react':
      return (
        <svg {...common} fill="none" stroke="#2F9FC0" strokeWidth="2">
          {[0, 60, 120].map((a) => <ellipse key={a} cx="24" cy="24" rx="21" ry="8" transform={`rotate(${a} 24 24)`} />)}
          <circle cx="24" cy="24" r="4" fill="#41566B" stroke="none" />
        </svg>
      );
    case 'flutter':
      return (
        <svg {...common}>
          <path d="M29 4h13L17 29l-6.500-6.500z" fill="#5B8FBF" />
          <path d="M29 22h13L30 34l12 12H29L17 34z" fill="#3E6E9E" />
          <path d="M23.500 27.500 30 34l-6.500 6.500L17 34z" fill="#2A4A6E" />
        </svg>
      );
    case 'sklearn':
      return (
        <svg {...common}>
          <ellipse cx="30" cy="20" rx="15" ry="13" fill="#F7931E" />
          <ellipse cx="15" cy="31" rx="11" ry="10" fill="#3499CD" />
          <text x="25" y="30" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" fontStyle="italic" fill="#fff">scikit</text>
        </svg>
      );
    case 'django':
      return (
        <svg {...common}>
          <text x="24" y="35" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="32" fontWeight="600" letterSpacing="-2" fill="#1A1A1A">dj</text>
        </svg>
      );
    case 'python':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="42" height="42" rx="9" fill="#F5C54A" />
          <path fill="#16285F" d="M23.500 9c-6 0-7 2.500-7 5v4h8v1.500h-11c-3.500 0-5 2.500-5 6s1.500 6.500 5 6.500h3v-4.500c0-3 2.500-5 5.500-5h7c2.500 0 4.500-2 4.500-4.500V14c0-3-3-5-10-5zm-3.500 3a1.700 1.700 0 110 3.400 1.700 1.700 0 010-3.400z" />
          <path fill="#231F18" d="M24.500 39c6 0 7-2.500 7-5v-4h-8v-1.500h11c3.500 0 5-2.500 5-6s-1.500-6.500-5-6.500h-3v4.500c0 3-2.500 5-5.500 5h-7c-2.500 0-4.500 2-4.500 4.500v4c0 3 3 5 10 5zm3.500-3a1.700 1.700 0 110-3.400 1.700 1.700 0 010 3.400z" />
        </svg>
      );
    case 'html':
      return (
        <svg {...common}>
          <path d="M7 4h34l-3.200 35L24 44l-13.800-5z" fill="#E34F26" />
          <path d="M16 12h17l-.5 5H21.500l.4 5h10.200l-1 12-7.100 2.200-7.100-2.200-.4-6h5l.2 2.300 2.300.7 2.400-.7.3-3.500h-9.500z" fill="#fff" />
        </svg>
      );
    case 'cloud':
      return (
        <svg {...common} fill="none" stroke="#F29900" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="29" width="36" height="12" rx="3" />
          <path d="M12 35h.1M18 35h.1M27 35h9" />
          <path d="M24 24V6m-7 7 7-7 7 7" />
        </svg>
      );
  }
}
