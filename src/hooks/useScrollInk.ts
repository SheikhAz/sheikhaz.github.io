import { useEffect, type RefObject } from 'react';
import { inkStore } from './inkStore';
import { buildInkLayout, lengthAt, type InkLayout } from './inkPath';

const INTRO_MS = 3200;

interface Stroke {
  el: SVGPathElement;
  len: number;
  /** Share of the intro timeline. */
  t0: number;
  t1: number;
}

/**
 * Single rAF loop: lerps scroll, scrubs the SVG line with stroke-dashoffset,
 * animates the wordmark on load and publishes the nib position to `inkStore`.
 */
export function useScrollInk(
  rootRef: RefObject<HTMLElement>,
  svgRef: RefObject<SVGSVGElement>,
  pathRef: RefObject<SVGPathElement>,
  afterRef: RefObject<SVGPathElement>,
  reducedMotion: boolean,
) {
  useEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    const path = pathRef.current;
    const after = afterRef.current;
    if (!root || !svg || !path || !after) return;

    let layout: InkLayout | null = null;
    let strokes: Stroke[] = [];
    let smooth = window.scrollY;
    let intro = reducedMotion || window.scrollY > 40 ? 1 : 0;
    let last = performance.now();
    let raf = 0;
    let pending = 0;
    let alive = true;

    const toDoc = (el: SVGPathElement, at: number) => {
      const p = el.getPointAtLength(at);
      const m = el.getScreenCTM()!;
      return { x: m.a * p.x + m.c * p.y + m.e + window.scrollX, y: m.b * p.x + m.d * p.y + m.f + window.scrollY };
    };

    const measure = () => {
      pending = 0;
      // DOM order is paint order; `data-last` moves a stroke to the end of the writing order.
      const els = Array.from(document.querySelectorAll<SVGPathElement>('[data-stroke]')).sort(
        (a, b) => Number('last' in a.dataset) - Number('last' in b.dataset),
      );
      if (!els.length) return;
      const lens = els.map((el) => el.getTotalLength());
      const sum = lens.reduce((s, l) => s + l, 0);
      let acc = 0;
      strokes = els.map((el, i) => {
        const t0 = acc / sum;
        acc += lens[i];
        el.style.strokeDasharray = `${lens[i]} ${lens[i] + 20}`;
        return { el, len: lens[i], t0, t1: acc / sum };
      });
      const end = strokes[strokes.length - 1];
      svg.setAttribute('height', String(root.offsetHeight));
      svg.setAttribute('width', String(root.clientWidth));
      layout = buildInkLayout(toDoc(end.el, end.len));
      if (!layout) return;
      path.setAttribute('d', layout.d);
      after.setAttribute('d', layout.dAfter);
      // two elements, because a dash pattern restarts on every subpath
      path.style.strokeDasharray = `${layout.split} ${layout.split + 20}`;
      const rest = layout.total - layout.split;
      after.style.strokeDasharray = `${rest} ${rest + 20}`;
      inkStore.ready = true;
    };
    const schedule = () => {
      if (!pending && alive) pending = requestAnimationFrame(measure);
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (!layout) return;

      const target = window.scrollY;
      const prev = smooth;
      smooth = reducedMotion ? target : smooth + (target - smooth) * (1 - Math.exp(-dt * 8));
      inkStore.velocity = reducedMotion ? 0 : (smooth - prev) / dt;

      // Scrolling early fast-forwards the signature.
      if (intro < 1) intro = Math.min(1, intro + (dt * 1000) / INTRO_MS + (target > 40 ? 0.12 : 0));

      let len = reducedMotion ? layout.total : lengthAt(layout.keyframes, smooth);
      const { split, total } = layout;
      path.style.strokeDashoffset = String(Math.max(0, split - len));
      path.style.opacity = len < 1 ? '0' : '1';
      after.style.strokeDashoffset = String(total - split - Math.max(0, len - split));
      after.style.opacity = len - split < 0.5 ? '0' : '1';

      for (const s of strokes) {
        const k = Math.min(1, Math.max(0, (intro - s.t0) / (s.t1 - s.t0)));
        s.el.style.strokeDashoffset = String(s.len * (1 - k));
        s.el.style.opacity = k > 0 ? '1' : '0';
      }
      // solid letters appear once their last contour is traced; the clipped twin copies the orange line
      document.querySelectorAll<SVGPathElement>('[data-fill]').forEach((el) => {
        const done = strokes[Number(el.dataset.fill)];
        el.style.opacity = done && intro >= done.t1 ? '1' : '0';
      });
      const lead = strokes[strokes.length - 1];
      const twin = document.querySelector<SVGPathElement>('[data-mirror]');
      if (lead && twin) {
        const { strokeDasharray, strokeDashoffset, opacity } = lead.el.style;
        Object.assign(twin.style, { strokeDasharray, strokeDashoffset, opacity });
      }

      for (const m of layout.marks) {
        const on = reducedMotion || (m.len !== undefined ? len >= m.len : inkStore.y >= (m.y ?? 0));
        const value = on ? 'true' : 'false';
        if (m.el.dataset.inked !== value) m.el.dataset.inked = value;
      }

      let a: { x: number; y: number };
      let b: { x: number; y: number };
      if (intro < 1) {
        const s = strokes.find((st) => intro <= st.t1) ?? strokes[strokes.length - 1];
        const at = s.len * Math.min(1, Math.max(0, (intro - s.t0) / (s.t1 - s.t0)));
        a = toDoc(s.el, at);
        b = toDoc(s.el, Math.min(s.len, at + 6));
      } else {
        // reduced motion: rest at the signature up top, at the wax seal at the bottom
        if (reducedMotion) len = target < window.innerHeight ? 0 : layout.total;
        const second = len > split + 0.5;
        const stroke = second ? after : path;
        const size = second ? total - split : split;
        const at = Math.min(size, second ? len - split : len);
        a = stroke.getPointAtLength(at);
        // tangent sampled just behind the nib at the very end of a stroke
        const from = Math.min(at, size - 6);
        b = stroke.getPointAtLength(from + 6);
        const tail = stroke.getPointAtLength(from);
        b = { x: a.x + b.x - tail.x, y: a.y + b.y - tail.y };
      }
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const n = Math.hypot(dx, dy) || 1;
      inkStore.x = a.x;
      inkStore.y = a.y;
      inkStore.lead = len > split + 0.5 && a.y < layout.leadEndY;
      inkStore.tx = dx / n;
      inkStore.ty = dy / n;
      inkStore.rest = Math.min(1, Math.max(0, (len - (layout.total - 320)) / 320));
    };

    const ro = new ResizeObserver(schedule);
    ro.observe(root);
    window.addEventListener('resize', schedule);
    void document.fonts.ready.then(schedule);
    schedule();
    raf = requestAnimationFrame(frame);

    return () => {
      alive = false;
      ro.disconnect();
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pending);
    };
  }, [rootRef, svgRef, pathRef, afterRef, reducedMotion]);
}
