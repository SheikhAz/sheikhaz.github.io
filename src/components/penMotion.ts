import { inkStore } from '../hooks/inkStore';

const DEG = Math.PI / 180;

/** Lean from vertical (radians) for the current stroke. */
export function penTilt(): number {
  const writing = 40 + inkStore.tx * 8 - Math.max(0, inkStore.ty) * 2;
  const tilt = Math.min(50, Math.max(30, writing));
  return (tilt + (38 - tilt) * inkStore.rest) * DEG;
}
