import { navLinks } from '../data/portfolio';

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 backdrop-blur-[10px]" style={{ background: 'var(--nav-bg)' }}>
      <nav aria-label="Primary" className="mx-auto flex h-full max-w-6xl items-center justify-between px-6">
        <a href="#hero" className={"font-serif text-[22px] italic text-ink"}>azzy</a>
        <ul className={"hidden items-center gap-[26px] text-[13px] text-ink min-[769px]:flex"}>
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="link-underline">{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="inline-block rounded-full bg-pill px-4 py-2 text-white transition-transform hover:-translate-y-px">
              Let&apos;s talk →
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
