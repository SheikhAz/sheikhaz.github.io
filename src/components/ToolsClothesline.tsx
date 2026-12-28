import { useState } from 'react';
import { tools, type Tool } from '../data/portfolio';
import { BrandIcon } from './BrandIcons';

/** Vertical offsets that give the string its sag (desktop). */
const SAG = ['md:mt-0', 'md:mt-[14px]', 'md:mt-[23px]', 'md:mt-[27px]', 'md:mt-[23px]', 'md:mt-[14px]', 'md:mt-0'];

function Tag({ tool, index }: { tool: Tool; index: number }) {
  const [swinging, setSwinging] = useState(false);
  const swing = () => setSwinging(true);
  return (
    // The 7th tag is centred on its own row on mobile (3 + 3 + 1).
    <li className={`relative w-[calc((100%-24px)/3)] max-w-[104px] min-[900px]:w-[104px] ${SAG[index].replace('md:', 'min-[900px]:')}`}>
      <span data-ink="peg" className="absolute left-0 top-0 h-0 w-full" />
      <button
        type="button"
        onPointerEnter={swing}
        onClick={swing}
        onAnimationEnd={() => setSwinging(false)}
        className={`tag relative flex h-[114px] w-full cursor-default flex-col items-center justify-center rounded-[10px] border border-hairline bg-card px-1 pt-2 ${swinging ? 'swinging' : ''}`}
        style={{ '--tilt': `${tool.tilt}deg`, boxShadow: 'var(--shadow-soft)' } as React.CSSProperties}
      >
        <span aria-hidden className="tape left-1/2 -top-[9px] h-5 w-4 -translate-x-1/2">
          <span className="absolute inset-x-0 top-[8px] h-px bg-black/15" />
        </span>
        <BrandIcon icon={tool.icon} />
        <span className="mt-2.5 whitespace-nowrap text-[13px] font-semibold">{tool.name}</span>
        <span className="mt-1 whitespace-nowrap text-[8.500px] uppercase tracking-[0.14em] text-ink-3">{tool.role}</span>
      </button>
    </li>
  );
}

export function ToolsClothesline() {
  return (
    <section id="tools" className="relative mx-auto max-w-5xl px-8 py-24">
      <p className="eyebrow">— In my bag</p>
      <h2 className="headline">The tools I build with.</h2>
      <ul className="mx-auto mt-20 flex max-w-[336px] flex-wrap items-start justify-center gap-x-3 gap-y-14 min-[900px]:max-w-none min-[900px]:flex-nowrap min-[900px]:justify-between min-[900px]:gap-3">
        {tools.map((t, i) => <Tag key={t.name} tool={t} index={i} />)}
      </ul>
      <p className="mt-12 text-center font-serif text-[14px] italic text-[#8A8C92]">
        Hover a tag. They&apos;re hanging on the same ink line you&apos;ve been scrolling along.
      </p>
    </section>
  );
}
