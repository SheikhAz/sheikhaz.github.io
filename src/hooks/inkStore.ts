/** Mutable, render-free state shared by the SVG ink line, the wordmark and the pen. */
export interface InkStore {
  /** Nib position in document coordinates. */
  x: number;
  y: number;
  /** Unit tangent of the stroke being written. */
  tx: number;
  ty: number;
  /** Smoothed scroll velocity, px/s. */
  velocity: number;
  /** 0..1 — how close the pen is to its final resting place. */
  rest: number;
  ready: boolean;
  /** True on the first stretch in "In my bag", where the pen must stay visible. */
  lead: boolean;
}

export const inkStore: InkStore = { x: 0, y: 0, tx: 1, ty: 0, velocity: 0, rest: 0, ready: false, lead: false };
