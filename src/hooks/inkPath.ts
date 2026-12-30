/** Builds the full-page ink line from the real DOM anchors (all in document coordinates). */

export interface Keyframe {
  scroll: number;
  len: number;
}

export interface Mark {
  el: HTMLElement;
  /** Inked once the nib has travelled this far… */
  len?: number;
  /** …or once the nib has descended past this document y. */
  y?: number;
}

export interface InkLayout {
  /** Hero → Process. */
  d: string;
  /** "In my bag" → seal. Nothing is drawn across the Work section in between. */
  dAfter: string;
  /** Length of `d`; the nib moves on to `dAfter` beyond this. */
  split: number;
  /** Combined length of both strokes. */
  total: number;
  keyframes: Keyframe[];
  marks: Mark[];
  /** Document y where the lead-in of `dAfter` meets the first tag. */
  leadEndY: number;
}

/** Layout box that ignores CSS transforms (tilts, swings, marquee). */
export function docBox(el: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  return { x, y, w, h, cx: x + w / 2, cy: y + h / 2, r: x + w, b: y + h };
}

const all = (sel: string) => Array.from(document.querySelectorAll<HTMLElement>(sel));
const one = (sel: string) => document.querySelector<HTMLElement>(sel);

export function buildInkLayout(start: { x: number; y: number }): InkLayout | null {
  const about = one('[data-ink="about"]');
  const journey = one('[data-ink="journey"]');
  const years = all('[data-ink="year"]');
  const badges = all('[data-ink="badge"]');
  const work = one('[data-ink="work"]');
  const pegs = all('[data-ink="peg"]');
  const contact = one('[data-ink="contact"]');
  const cta = one('[data-ink="cta"]');
  const seal = one('[data-ink="seal"]');
  const ais = all('[data-ink="ai"]');
  if (!about || !journey || !work || !contact || !cta || !seal || !badges.length || !pegs.length || !ais.length) return null;

  const W = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
  const mobile = W <= 768;

  const meter = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const frames: Keyframe[] = [{ scroll: 0, len: 0 }];
  const marks: Mark[] = [];
  let d = `M ${start.x} ${start.y}`;
  let px = start.x;
  let py = start.y;
  let total = 0;

  const commit = (cmd: string, x: number, y: number, at?: number) => {
    d += ` ${cmd}`;
    px = x;
    py = y;
    meter.setAttribute('d', d);
    total = meter.getTotalLength();
    // `at` = where in the viewport (0 top … 1 bottom) the nib should be on arrival.
    if (at !== undefined) frames.push({ scroll: y - vh * at, len: total });
  };
  const curve = (c1x: number, c1y: number, c2x: number, c2y: number, x: number, y: number, at?: number) =>
    commit(`C ${c1x} ${c1y} ${c2x} ${c2y} ${x} ${y}`, x, y, at);
  /** S-curve with vertical tangents at both ends. */
  const drop = (x: number, y: number, at?: number) => {
    const k = (y - py) * 0.5;
    curve(px, py + k, x, y - k, x, y, at);
  };

  // 2 · About — down the left margin
  const a = docBox(about);
  const margin = mobile ? 10 : Math.max(18, a.x - 130);
  // skirt the hero copy on the right, then cross beneath it
  const hero = docBox(document.getElementById('hero')!);
  const side = mobile ? W - 8 : Math.min(W - 24, Math.max(start.x - 40, W / 2 + 300));
  const floor = hero.b - 4;
  curve(px + 40, py + 6, side, py + 30, side, py + 110);
  curve(side, floor - 40, side - 30, floor, side - 130, floor, 0.8);
  curve(W * 0.4, floor, margin, floor + 10, margin, a.y + 20, 0.62);
  curve(margin, a.y + a.h * 0.35, margin + 20, a.y + a.h * 0.65, margin, a.b, 0.68);

  // 3 · Journey — weave behind the years
  years.forEach((row, i) => {
    const b = docBox(row);
    const x = mobile ? (i % 2 ? 9 : 24) : b.x + (i % 2 ? 20 : 118);
    drop(x, b.y + Math.min(b.h / 2, 52), 0.6);
    marks.push({ el: row.closest<HTMLElement>('[data-row]')!, y: b.y + 20 });
  });

  // 4 · Process — dead straight through the badge midpoints
  const boxes = badges.map(docBox);
  const rows: { el: HTMLElement; box: ReturnType<typeof docBox> }[][] = [];
  badges.forEach((el, i) => {
    const last = rows[rows.length - 1];
    if (last && Math.abs(last[0].box.cy - boxes[i].cy) < 5) last.push({ el, box: boxes[i] });
    else rows.push([{ el, box: boxes[i] }]);
  });
  rows.forEach((row, r) => {
    const y = row[0].box.cy;
    const entryX = Math.max(mobile ? 6 : 12, row[0].box.x - (mobile ? 14 : 60));
    if (r === 0) curve(px, py + (y - py) * 0.6, entryX - 44, y, entryX, y, 0.66);
    else {
      // mobile 2×2: loop from the end of one row into the next
      const textEnd = Math.max(...rows[r - 1].map(({ el }) => docBox(el.closest<HTMLElement>('[data-step]')!).b));
      const gapY = (textEnd + row[0].box.y) / 2;
      curve(W - 6, py, W - 6, py + 30, W - 6, py + 70);
      curve(W - 6, gapY - 40, W - 6, gapY, W - 50, gapY);
      commit(`L 40 ${gapY}`, 40, gapY);
      curve(4, gapY, 4, y, entryX, y, 0.6);
    }
    row.forEach(({ el, box }, i) => {
      const from = 0.66 - ((r * row.length + i) / boxes.length) * 0.3;
      commit(`L ${box.cx} ${y}`, box.cx, y, rows.length > 1 ? undefined : from);
      marks.push({ el: el.closest<HTMLElement>('[data-step]')!, len: total - 2 });
    });
    const exit = Math.min(W - 10, row[row.length - 1].box.r + (mobile ? 30 : 130));
    commit(`L ${exit} ${y}`, exit, y, rows.length > 1 ? 0.55 - r * 0.08 : 0.34);
  });

  // 5 · Work — no line here: the first stroke stops after Process and the pen lifts
  const split = total;
  const splitAt = d.length;

  // 6 · Tools — starts at the top left of "In my bag", then sags through every tag clip
  const pts = pegs.map(docBox);
  const first = pts[0];
  const leftX = Math.max(6, first.cx - (mobile ? 70 : 110));
  const startX = Math.max(6, first.cx - 320);
  const startY = docBox(document.getElementById('tools')!).y + 40;
  // hold the length until the new start is on screen, so line and pen appear together
  frames.push({ scroll: Math.max(frames[frames.length - 1].scroll + 1, startY - vh * 0.85), len: split });
  d += ` M ${startX} ${startY}`;
  px = startX;
  py = startY;
  const endOfLead = first.y - (mobile ? 6 : 14);
  curve(startX + (mobile ? 0 : 10), startY + (endOfLead - startY) * 0.7, leftX - (mobile ? 0 : 130), endOfLead + (mobile ? -20 : 8), leftX, endOfLead, 0.66);
  pts.forEach((p, i) => {
    const prev = i ? pts[i - 1] : null;
    if (prev && p.y - prev.y > 60) {
      // wrap to the next row of tags
      const rowStart = Math.max(6, p.cx - 70);
      curve(px + 60, py, W - 2, py + 10, W - 14, py + (p.y - py) * 0.45);
      curve(W - 40, p.y - 24, rowStart - 40, p.y - 50, rowStart, p.y - 6);
    }
    const dx = p.cx - px;
    const at = 0.66 - (i / pts.length) * 0.24;
    curve(px + dx * 0.33, py + 5, p.cx - dx * 0.33, p.y + 5, p.cx, p.y, at);
  });
  const lastPeg = pts[pts.length - 1];
  const tail = Math.min(W - 8, lastPeg.cx + (mobile ? 70 : 110));
  curve(px + 40, py + 4, tail - 30, lastPeg.y, tail, lastPeg.y - (mobile ? 4 : 14), 0.4);

  // 7 · Contact — sweep in from top-left, arch under the CTA, land beside the seal
  const c = docBox(contact);
  const btn = docBox(cta);
  const wax = docBox(seal);
  const inX = mobile ? 12 : W * 0.1;
  // down the right edge, then back through the AI tags from right to left
  const aiPts = ais.map(docBox).reverse();
  const edge = mobile ? W - 6 : Math.min(W - 16, px + 20);
  aiPts.forEach((p, i) => {
    const at = 0.55 - (i / aiPts.length) * 0.12;
    if (i === 0) curve(edge, py + 30, edge, p.y, p.cx, p.y, at);
    else {
      const dx = p.cx - px;
      curve(px + dx * 0.33, py + 6, p.cx - dx * 0.33, p.y + 6, p.cx, p.y, at);
    }
  });
  // swing left of the caption, then on to Contact
  const toolsEnd = docBox(document.getElementById('tools')!).b;
  const leftOut = mobile ? 6 : Math.max(12, W / 2 - 340);
  curve(px - 80, py + 4, leftOut, py + 10, leftOut, py + 90);
  curve(leftOut, toolsEnd, inX, c.y - 30, inX, c.y + 90, 0.62);
  const under = docBox(one('[data-ink="social"]')!).b + 18;
  curve(inX - (mobile ? 6 : 30), btn.y, btn.x - 110, under + 30, btn.cx, under, 0.7);
  const endX = mobile ? wax.r + 6 : wax.r + 26;
  const endY = wax.b + 4;
  curve(btn.r + 40, under - 24, endX - 90, endY + 40, endX, endY);
  frames.push({ scroll: maxScroll, len: total });

  // Make scroll → length strictly increasing and reachable.
  frames[frames.length - 1].scroll = maxScroll;
  for (let i = frames.length - 2; i > 0; i--) frames[i].scroll = Math.min(frames[i].scroll, frames[i + 1].scroll - 24);
  for (let i = 1; i < frames.length; i++) frames[i].scroll = Math.max(frames[i].scroll, frames[i - 1].scroll + 1);

  all('[data-ink="word"]').forEach((el) => marks.push({ el, y: docBox(el).y - vh * 0.05 }));

  return { d: d.slice(0, splitAt), dAfter: d.slice(splitAt).trim(), split, total, keyframes: frames, marks, leadEndY: first.y - 16 };
}

export function lengthAt(frames: Keyframe[], scroll: number): number {
  if (scroll <= frames[0].scroll) return frames[0].len;
  for (let i = 1; i < frames.length; i++) {
    const b = frames[i];
    if (scroll <= b.scroll) {
      const a = frames[i - 1];
      return a.len + ((scroll - a.scroll) / (b.scroll - a.scroll || 1)) * (b.len - a.len);
    }
  }
  return frames[frames.length - 1].len;
}