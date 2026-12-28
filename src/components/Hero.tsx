import { HeroDrawCanvas } from './HeroDrawCanvas';
import { HeroBackdrop } from './HeroBackdrop';
import { Wordmark } from './Wordmark';

export function Hero() {
  return (
    <section id="hero" className="isolate relative flex min-h-screen min-h-[100svh] flex-col items-center justify-center px-6 pb-24 pt-20 text-center">
      <HeroDrawCanvas />

      <div className="pointer-events-none relative flex w-full flex-col items-center [&_a]:pointer-events-auto">
        <div className="relative w-[96%] min-[769px]:w-[min(68vw,880px,100vh)]">
          {/* painted behind the lettering, and never blocks drawing */}
          <div className="absolute inset-0 -z-10">
            <HeroBackdrop />
          </div>
          <p className="name-tag absolute -top-4 left-[4%]">Hi, I&apos;m Azzy</p>
          <Wordmark />
          <p className="name-tag absolute -bottom-1 left-[4%]">2026</p>
          <p className="name-tag absolute -bottom-1 right-[16%]">Sheikh Azmatulla</p>
        </div>
        <h1 className="mt-6 font-serif text-[26px] italic leading-tight min-[769px]:text-[clamp(34px,3vw,42px)]">
          I build products you want to use.
        </h1>
        <p className="mt-3 max-w-[420px] text-[14px] leading-relaxed text-[#606268]">
          Full-stack &amp; AI/ML developer. Messy requirements in, calm SaaS apps and deployed models out. Built lean from Bhilai.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 text-[13px] font-medium">
          <a href="#work" className="rounded-full border border-ink-navy bg-ink-navy px-5 py-2.5 text-white transition-transform hover:-translate-y-0.5">
            See my work
          </a>
          <a href="#contact" className="rounded-full border border-chip bg-paper px-5 py-2.5 text-[#1A1B1E] transition-transform hover:-translate-y-0.5">
            Let&apos;s talk →
          </a>
        </div>
      </div>

      <p className="pointer-events-none absolute inset-x-6 bottom-12 font-serif text-[13px] italic text-[#8C8E94]">
        psst... draw anywhere up here, then scroll! the pen keeps going.
      </p>
      <p className="pointer-events-none absolute bottom-4 right-6 font-serif text-[15px] italic text-[#303238]">so far...</p>
    </section>
  );
}
