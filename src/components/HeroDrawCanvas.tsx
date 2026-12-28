import { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
  t: number;
}

/** Freehand fountain-pen layer: the faster you move, the finer the line. */
export function HeroDrawCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === width && h === height) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const keep = document.createElement('canvas');
      keep.width = canvas.width;
      keep.height = canvas.height;
      keep.getContext('2d')!.drawImage(canvas, 0, 0);
      const oldW = width;
      const oldH = height;
      width = w;
      height = h;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      if (oldW && oldH) ctx.drawImage(keep, 0, 0, oldW * dpr, oldH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(14, 31, 84, 0.88)';
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let active: number | null = null;
    let last: Point = { x: 0, y: 0, t: 0 };
    let mid = { x: 0, y: 0 };
    let weight = 2.4;

    const local = (e: PointerEvent): Point => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top, t: e.timeStamp };
    };
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      active = e.pointerId;
      last = local(e);
      mid = last;
      weight = 2.4;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerId !== active) return;
      const p = local(e);
      const speed = Math.hypot(p.x - last.x, p.y - last.y) / Math.max(1, p.t - last.t);
      const goal = Math.max(1.2, Math.min(3.4, 3.4 - speed * 1.4));
      weight += (goal - weight) * 0.3;
      const next = { x: (last.x + p.x) / 2, y: (last.y + p.y) / 2 };
      ctx.lineWidth = weight;
      ctx.beginPath();
      ctx.moveTo(mid.x, mid.y);
      ctx.quadraticCurveTo(last.x, last.y, next.x, next.y);
      ctx.stroke();
      mid = next;
      last = p;
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId === active) active = null;
    };

    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    return () => {
      ro.disconnect();
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
    };
  }, []);

  // touch-action: pan-y keeps the page scrollable on phones; sideways strokes draw.
  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full cursor-crosshair" style={{ touchAction: 'pan-y' }} />;
}
