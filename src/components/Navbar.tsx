import { useEffect, useState } from 'react';
import { navLinks } from '../data/portfolio';

export function Navbar() {
  // see-through while the bar is over the Work video
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const check = () => {
      const box = document.getElementById('work')?.getBoundingClientRect();
      setDark(!!box && box.top <= 32 && box.bottom >= 32);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);
  const text = dark ? 'text-white' : 'text-ink';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-300 ${dark ? '' : 'backdrop-blur-[10px]'}`} style={{ background: dark ? 'rgba(0, 0, 0, 0.3)' : 'var(--nav-bg)' }}>
      <nav aria-label="Primary" className="mx-auto flex h-full max-w-6xl items-center justify-between px-6">
        <a href="#hero" className={`font-serif text-[22px] italic ${text}`}>azzy</a>
        <ul className={`hidden items-center gap-[26px] text-[13px] ${text} min-[769px]:flex`}>
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="link-underline">{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className={`rounded-full px-4 py-2 transition-transform hover:-translate-y-px inline-block ${dark ? 'bg-white text-black' : 'bg-pill text-white'}`}>
              Let&apos;s talk →
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
