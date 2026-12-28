import { useRef } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { InkPathOverlay } from './components/InkPathOverlay';
import { Journey } from './components/Journey';
import { Navbar } from './components/Navbar';
import { Pen } from './components/Pen';
import { Process } from './components/Process';
import { ToolsClothesline } from './components/ToolsClothesline';
import { WorkMarquee } from './components/WorkMarquee';
import { useReducedMotion } from './hooks/useMediaQuery';
import { useScrollInk } from './hooks/useScrollInk';

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const after = useRef<SVGPathElement>(null);
  useScrollInk(root, svg, path, after, useReducedMotion());

  return (
    // offsets are measured against the document, so this wrapper stays unpositioned-at-origin
    <div ref={root} className="relative" style={{ overflowX: 'clip' }}>
      <Navbar />
      <InkPathOverlay ref={svg} pathRef={path} afterRef={after} />
      <main className="relative">
        <Hero />
        <About />
        <Journey />
        <Process />
        <WorkMarquee />
        <ToolsClothesline />
        <Contact />
      </main>
      <Pen />
    </div>
  );
}
