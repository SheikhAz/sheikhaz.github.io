import { useEffect, useRef } from 'react';
import { projects, type Project } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useMediaQuery';
import { LivePreview } from './LivePreview';

/** Slider speed in px per second. */
const SPEED = 90;

function Card({ project }: { project: Project }) {
  return (
    <article
      className="work-card relative w-[var(--card-w)] shrink-0 rounded-lg border border-hairline bg-card"
      style={{ '--tilt': `${project.tilt}deg` } as React.CSSProperties}
    >
      <span className="tape left-1/2 -top-[9px] z-10 h-[18px] w-16 -translate-x-1/2" style={{ rotate: `${-project.tilt * 1.4}deg` }} />
      <LivePreview project={project} />
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="block min-h-[108px] rounded-b-[7px] bg-white px-5 py-[18px]">
        <h3 className="font-serif text-[23px] italic leading-none">{project.title} <span aria-hidden className="text-[16px]">↗</span></h3>
        <p className="mt-2 text-[12px] leading-relaxed text-ink-2">{project.subtitle}</p>
      </a>
    </article>
  );
}

export function WorkMarquee() {
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  // wake sleeping servers while the visitor is still on the way here
  useEffect(() => {
    const frames: HTMLIFrameElement[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        // a hidden frame, not fetch(): Chrome reports a no-cors fetch of an HTML page as blocked
        projects.filter((p) => p.sleeps).forEach((p) => {
          const frame = document.createElement('iframe');
          frame.sandbox.value = ''; // no scripts, forms or popups
          frame.hidden = true;
          frame.src = p.url;
          document.body.append(frame);
          frames.push(frame);
        });
      },
      { rootMargin: '1500px 0px' },
    );
    io.observe(section.current!);
    return () => {
      io.disconnect();
      frames.forEach((frame) => frame.remove());
    };
  }, []);

  // Position of the slider in px: 0 puts the first card in the lead spot.
  const motion = useRef({ pos: 0, target: null as number | null, drag: null as number | null });

  const slides = () => Array.from(track.current!.children) as HTMLElement[];
  const metrics = () => {
    const cards = slides();
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const width = cards[0].offsetWidth;
    const set = step * projects.length;
    const edge = Math.max(16, (viewport.current!.clientWidth - width * 1.5 - (step - width)) / 2);
    // slots kept left of the lead card, so a card only jumps to the back once fully off screen
    const behind = Math.ceil((edge + width + 80) / step);
    return { step, set, edge, behind };
  };
  const wrap = (v: number, set: number) => ((v % set) + set) % set;

  // one rAF loop moves the cards, right to left, forever; each wraps around on its own
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const m = motion.current;
      const { step, set, edge, behind } = metrics();
      if (m.target !== null) {
        m.pos += (m.target - m.pos) * (reduced ? 1 : 1 - Math.exp(-dt * 7));
        if (Math.abs(m.target - m.pos) < 0.5) {
          m.pos = m.target;
          m.target = null;
        }
      } else if (!reduced && m.drag === null) {
        m.pos = wrap(m.pos + SPEED * dt, set);
      }
      slides().forEach((el, i) => {
        const x = wrap(i * step - m.pos + behind * step, set) - behind * step;
        el.style.transform = `translate3d(${edge + x - i * step}px, 0, 0)`;
      });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  /** Glide, the short way round, until this card is the complete one on screen. */
  const show = (index: number) => {
    const { step, set } = metrics();
    const m = motion.current;
    m.target = m.pos + wrap(index * step - m.pos + set / 2, set) - set / 2;
  };

  const slide = (dir: 1 | -1) => {
    const m = motion.current;
    const { step } = metrics();
    const from = m.target ?? m.pos;
    m.target = (dir > 0 ? Math.floor(from / step + 0.01) + 1 : Math.ceil(from / step - 0.01) - 1) * step;
  };

  // swipe / drag sideways; vertical swipes still scroll the page
  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    motion.current.drag = e.clientX;
    motion.current.target = null;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const m = motion.current;
    if (m.drag === null) return;
    m.pos = wrap(m.pos + m.drag - e.clientX, metrics().set);
    m.drag = e.clientX;
  };
  const endDrag = () => {
    motion.current.drag = null;
  };

  const arrow = 'h-11 w-11 rounded-full border border-ink/30 bg-white/70 text-ink hover:bg-ink hover:text-white';

  return (
    <section ref={section} id="work" className="work-section relative py-24">
      {/* sits below the orange ink line (z -1), which sits below the cards */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[-2]">
        <div className="globe globe-blue work-globe-blue" />
        <div className="globe globe-orange work-globe-orange" />
      </div>
      <div className="work-heading flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">— Selected work</p>
          <h2 className="headline">Things I&apos;ve shipped.</h2>
        </div>
        <div className="flex gap-3">
          <button type="button" aria-label="Previous project" className={arrow} onClick={() => slide(-1)}>←</button>
          <button type="button" aria-label="Next project" className={arrow} onClick={() => slide(1)}>→</button>
        </div>
      </div>
      <div
        ref={viewport}
        data-ink="work"
        className="mt-4 cursor-grab touch-pan-y py-6 active:cursor-grabbing"
        style={{ overflowX: 'clip' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={track} className="flex w-max gap-8">
          {projects.map((p, i) => (
            <div
              key={p.id}
              className="will-change-transform"
              onFocus={(e) => { if (e.target.matches(':focus-visible')) show(i); }}
            >
              <Card project={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}