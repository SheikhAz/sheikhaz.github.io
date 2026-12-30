import { rightNow, skills } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-5xl px-8 py-28 min-[769px]:py-36">
      <div data-ink="about" className="grid items-center gap-14 min-[769px]:grid-cols-[60fr_38fr]">
        <div>
          <p className="eyebrow">— About me</p>
          <h2 className="headline !text-[clamp(34px,4.6vw,56px)]">
            Part engineer,<br />part ML builder, fully<br />pragmatic.
          </h2>
          <p className="mt-6 max-w-[480px] text-[15px] leading-[1.75] text-[#585A60]">
            I&apos;m Sheikh Azmatulla (Azzy), a B.Tech CSE (AI/ML) student who went from zero coding experience
            in 2023 to independently shipping production software. I build Django SaaS platforms, Flutter
            and React apps, and applied ML tools—pairing 240+ Python DSA problems and self-hosted Linux
            deployments with pragmatic AI-assisted workflows.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {skills.map((s) => (
              <li key={s} className="skill-chip rounded-full px-3.5 py-1.5 text-[12px] text-[#2D2F35]">{s}</li>
            ))}
          </ul>
        </div>

        <aside
          className="relative mx-auto w-full max-w-[340px] rotate-[2.5deg] border px-7 py-6"
          style={{ background: 'var(--sticky-bg)', borderColor: 'var(--sticky-border)', boxShadow: 'var(--shadow-soft)' }}
        >
          <span className="tape left-1/2 -top-[10px] h-5 w-[72px] -translate-x-1/2 -rotate-1" style={{ background: 'rgba(243, 223, 160, 0.86)' }} />
          <h3 className="font-serif text-[18px] italic text-[#1C1D21]">right now...</h3>
          <ul className="mt-3 space-y-2.5 text-[13px] leading-snug text-[#3E4046]">
            {rightNow.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span aria-hidden className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-current" />
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}