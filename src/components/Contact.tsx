import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolio';
import { WaxSeal } from './WaxSeal';

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

const inkWords = (line: string) =>
  line.split(' ').map((word, i) => (
    <span key={i}>
      <span data-ink="word" className="ink-word">{word}</span>{' '}
    </span>
  ));

export function Contact() {
  const [toast, setToast] = useState('');
  const [stamping, setStamping] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const stamp = async () => {
    setStamping(true);
    const ok = await copy(profile.email);
    setToast(ok ? 'Email copied' : profile.email);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(''), 2200);
  };

  const mailto = `mailto:${profile.email}`;
  const sayHi = profile.whatsapp
    ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappMessage)}`
    : mailto;

  return (
    <>
      <section id="contact" data-ink="contact" className="relative flex min-h-[80vh] flex-col items-center justify-center px-6 pb-48 pt-28 text-center">
        <div className="glow bottom-0 right-0 h-[420px] w-[420px] max-w-full" />
        <p className="eyebrow">— Contact</p>
        <h2 className="headline !text-[clamp(36px,5.4vw,68px)]">
          {inkWords("Let's make something")}<br />{inkWords('people want to use.')}
        </h2>
        <a data-ink="cta" href={sayHi} {...(profile.whatsapp && { target: '_blank', rel: 'noopener noreferrer' })} className="relative mt-9 rounded-full bg-pill px-8 py-3.5 text-[14px] font-medium text-white transition-transform hover:-translate-y-0.5">
          Say hi to Azzy →
        </a>
        <ul data-ink="social" className="mt-5 flex gap-5 text-[13px] text-[#4A4C52]">
          {[['LinkedIn', profile.links.linkedin], ['GitHub', profile.links.github], ['Email', mailto]].map(([label, href]) => (
            <li key={label}>
              <a href={href} className="link-underline" {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>{label}</a>
            </li>
          ))}
        </ul>
        <div data-ink="seal" className="absolute bottom-10 right-[92px] h-24 w-24 min-[769px]:right-[20%]">
          <button type="button" onClick={stamp} onAnimationEnd={() => setStamping(false)} aria-label={`Copy email address ${profile.email}`} className={`seal rounded-full ${stamping ? 'stamping' : ''}`}>
            <WaxSeal />
          </button>
        </div>
      </section>

      <footer className="relative mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-hairline px-6 py-6 text-[11px] text-[#96979C]">
        <p>© 2026 Sheikh Azmatulla (Azzy) · Bhilai, India</p>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })} className="link-underline">
          Back to top ↑
        </button>
      </footer>

      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[55] flex justify-center">
        {toast && <span className="toast rounded-full bg-pill px-4 py-2 text-[12px] text-white shadow-lg">{toast}</span>}
      </div>
    </>
  );
}