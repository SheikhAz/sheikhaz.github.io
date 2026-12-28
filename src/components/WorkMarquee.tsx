import { useEffect, useRef } from 'react';
import { projects, type Project } from '../data/portfolio';
import { useIsMobile, useReducedMotion } from '../hooks/useMediaQuery';
import { Poster } from './Posters';

const WORK_VIDEO = 'https://pub-d1c7c991e2514d10af6abf44f4bbe11f.r2.dev/65493-514501821.mp4';

function Card({ project, hidden }: { project: Project; hidden?: boolean }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className="work-card relative block w-[var(--card-w)] shrink-0 rounded-lg border border-hairline bg-card"
      style={{ '--tilt': `${project.tilt}deg` } as React.CSSProperties}
    >
      <span className="tape left-1/2 -top-[9px] z-10 h-[18px] w-16 -translate-x-1/2" style={{ rotate: `${-project.tilt * 1.4}deg` }} />
      <svg aria-hidden viewBox="0 0 24 24" className="absolute -right-4 -top-4 h-6 w-6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
        <path d="M4 13c2 1.5 4 4 5 6 2-6 6-11 11-15" />
      </svg>
      <div aria-hidden className="h-[260px] overflow-hidden rounded-t-[7px]">
        <Poster id={project.id} />
      </div>
      <div className="min-h-[108px] rounded-b-[7px] bg-white px-5 py-[18px]">
        <h3 className="font-serif text-[23px] italic leading-none">{project.title} <span aria-hidden className="text-[16px]">↗</span></h3>
        <p className="mt-2 text-[12px] leading-relaxed text-ink-2">{project.subtitle}</p>
      </div>
    </a>
  );
}

export function WorkMarquee() {
  const mobile = useIsMobile();
  const reduced = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const carousel = mobile || reduced;

  // start on the middle card so both neighbours peek
  useEffect(() => {
    const el = scroller.current;
    if (el && mobile) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, [mobile]);

  // play the background only while the section is on screen
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (reduced) {
      el.pause();
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  // two identical halves → translateX(-50%) loops seamlessly on ultrawide screens too
  const half = [...projects, ...projects];

  return (
    <section id="work" className="work-section relative py-24">
      {/* sits below the orange ink line (z -1), which sits below the cards */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[-2] overflow-hidden bg-black">
        <video ref={video} className="h-full w-full object-cover" src={WORK_VIDEO} muted loop playsInline preload="metadata" />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      <div className="work-heading mx-auto max-w-5xl px-8">
        <p className="eyebrow">— Selected work</p>
        <h2 className="headline">Things I&apos;ve shipped.</h2>
      </div>
      <div data-ink="work" className="mt-8">
        {carousel ? (
          <div ref={scroller} className="no-scrollbar flex snap-x snap-mandatory gap-7 overflow-x-auto py-8" style={{ paddingInline: 'max(24px, calc(50% - var(--card-w) / 2))' }}>
            {projects.map((p) => (
              <div key={p.id} className="snap-center">
                <Card project={p} />
              </div>
            ))}
          </div>
        ) : (
          <div className="marquee overflow-hidden py-8">
            <div className="marquee-track">
              {[0, 1].map((h) => (
                <div key={h} className="flex gap-14 pr-14">
                  {half.map((p, i) => (
                    <Card key={`${h}-${p.id}-${i}`} project={p} hidden={h > 0 || i >= projects.length} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
