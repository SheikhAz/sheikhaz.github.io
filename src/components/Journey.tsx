import { journey } from '../data/portfolio';

export function Journey() {
  return (
    <section id="journey" className="relative mx-auto max-w-5xl px-8 py-24">
      <div data-ink="journey">
        <p className="eyebrow">— Journey</p>
        <h2 className="headline">Where I&apos;ve been so far.</h2>
      </div>
      <ol className="mt-12 border-t border-hairline">
        {journey.map((row) => (
          <li key={row.year} data-row className="grid gap-3 border-b border-hairline py-8 min-[769px]:grid-cols-[18%_34%_48%] min-[769px]:gap-0">
            <p data-ink="year" className="journey-year font-serif text-[44px] italic leading-none">{row.year}</p>
            <div className="min-[769px]:pr-6">
              <h3 className="text-[15px] font-semibold leading-snug">{row.role}</h3>
              <p className="mt-1.5 text-[12px] text-ink-3">{row.domain}</p>
            </div>
            <p className="text-[14px] leading-relaxed text-ink-2">{row.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
