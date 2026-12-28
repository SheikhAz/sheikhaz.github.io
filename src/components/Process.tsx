import { processSteps } from '../data/portfolio';

export function Process() {
  return (
    <section id="process" className="relative mx-auto max-w-5xl px-8 py-24">
      <p className="eyebrow">— How I work</p>
      <h2 className="headline">Scope, architect, build, ship.</h2>
      <ol className="mt-16 grid grid-cols-2 gap-x-6 gap-y-16 min-[769px]:grid-cols-4">
        {processSteps.map((step, i) => (
          <li key={step.title} data-step className="process-step flex flex-col items-center text-center">
            <span data-ink="badge" className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-current bg-paper font-serif text-[20px] italic">
              {i + 1}
            </span>
            <h3 className="mt-5 font-serif text-[24px] italic">{step.title}</h3>
            <p className="mt-2 max-w-[210px] text-[13px] leading-relaxed text-ink-2">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
