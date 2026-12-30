import type { ToolIcon } from '../data/portfolio';

/** Every image in assets/icons, so a missing file never breaks the build. */
const files = import.meta.glob<string>('../assets/icons/*.{webp,png,svg}', { eager: true, import: 'default' });

/** File name (without extension) for icons that come from images. */
const FILE_NAMES: Partial<Record<ToolIcon, string>> = {
  cloud: 'aws', claude: 'claude', django: 'django', docker: 'docker', gemini: 'gemini',
  chatgpt: 'openai', postgres: 'postgresql', python: 'python', sklearn: 'scikit', three: 'threedotjs',
  digitalocean: 'digitalocean', kubernetes: 'kubernetes', numpy: 'numpy', pandas: 'pandas',
  matplotlib: 'matplotlib', tensorflow: 'tensorflow',
  render: 'render', vercel: 'vercel', cloudinary: 'cloudinary', cloudflare: 'cloudflare', github: 'github',
};

const findImage = (name: string) =>
  Object.entries(files).find(([path]) => path.split('/').pop()?.split('.')[0] === name)?.[1];

export function BrandIcon({ icon }: { icon: ToolIcon }) {
  const common = { viewBox: '0 0 48 48', className: 'h-9 w-9', 'aria-hidden': true } as const;
  const file = FILE_NAMES[icon];
  const src = file ? findImage(file) : undefined;
  if (src) return <img src={src} alt="" className={`${common.className} object-contain`} />;
  switch (icon) {
    default:
      // Initials until the image file is added.
      return <span aria-hidden className="flex h-9 w-9 items-center justify-center font-serif text-[20px] italic">{icon.slice(0, 2)}</span>;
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
    case 'html':
      return (
        <svg {...common}>
          <path d="M7 4h34l-3.200 35L24 44l-13.800-5z" fill="#E34F26" />
          <path d="M16 12h17l-.5 5H21.500l.4 5h10.200l-1 12-7.100 2.200-7.100-2.200-.4-6h5l.2 2.300 2.300.7 2.400-.7.3-3.500h-9.500z" fill="#fff" />
        </svg>
      );
      }
}