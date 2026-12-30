import { useState } from 'react';
import { aiTools, tools, type Tool } from '../data/portfolio';
import { BrandIcon } from './BrandIcons';

/** Sag for three rows of string: 7, 7, then 6 tags. */
const ROW_OF_7 = [
  'min-[960px]:mt-0', 'min-[960px]:mt-[11px]', 'min-[960px]:mt-[18px]', 'min-[960px]:mt-[21px]',
  'min-[960px]:mt-[18px]', 'min-[960px]:mt-[11px]', 'min-[960px]:mt-0',
];
const ROW_OF_6 = [
  'min-[960px]:mt-0', 'min-[960px]:mt-[12px]', 'min-[960px]:mt-[19px]',
  'min-[960px]:mt-[19px]', 'min-[960px]:mt-[12px]', 'min-[960px]:mt-0',
];
const SAG = [...ROW_OF_7, ...ROW_OF_7, ...ROW_OF_6];

function Tag({ tool, anchor, className }: { tool: Tool; anchor: 'peg' | 'ai'; className: string }) {
  const [swinging, setSwinging] = useState(false);
  const swing = () => setSwinging(true);
  return (
    // Three per row on small screens, three sagging lines from 960px.
    <li className={`relative w-[calc((100%-24px)/3)] max-w-[104px] min-[960px]:w-[96px] ${className}`}>
      <span data-ink={anchor} className="absolute left-0 top-0 h-0 w-full" />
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
      <ul className="mx-auto mt-20 flex max-w-[336px] flex-wrap items-start justify-center gap-x-3 gap-y-14 min-[960px]:max-w-[744px]">
        {tools.map((t, i) => <Tag key={t.name} tool={t} anchor="peg" className={SAG[i]} />)}
      </ul>
      <div className="mt-14 flex flex-col items-center">
        <p className="text-[13px] text-ink-2">AI assistants I build with</p>
        <ul className="mt-12 flex w-full max-w-[336px] items-start justify-center gap-3 min-[960px]:gap-6">
          {aiTools.map((t, i) => (
            <Tag key={t.name} tool={t} anchor="ai" className={i === 1 ? 'min-[960px]:mt-[10px]' : ''} />
          ))}
        </ul>
      </div>
      <p className="mt-12 text-center font-serif text-[14px] italic text-[#8A8C92]">
        Hover a tag. They&apos;re hanging on the same ink line you&apos;ve been scrolling along.
      </p>
    </section>
  );
}