import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrthographicCamera } from '@react-three/drei';
import * as THREE from 'three';
import { inkStore } from '../hooks/inkStore';
import { useReducedMotion } from '../hooks/useMediaQuery';
import { penTilt } from './penMotion';

const DEG = Math.PI / 180;
const v2 = (x: number, y: number) => new THREE.Vector2(x, y);

/** Sideways sweep of the sword-liner hair: zero at the tip and at the ferrule. */
const HAIR = 78;
const sweep = (y: number) => {
  const t = Math.min(1, Math.max(0, y / HAIR));
  return -9 * Math.sin(Math.PI * t) * (1 - t) + 2.6 * Math.sin(Math.PI * t) * t;
};

/** Brush hair, tip exactly at the origin: fine hooked point, full belly, flattened section. */
function makeHair(): THREE.BufferGeometry {
  const profile = new THREE.SplineCurve([
    v2(0.01, 0), v2(0.7, 7), v2(1.8, 18), v2(4.2, 31), v2(7.4, 46), v2(7.8, 56), v2(6.6, 68), v2(5.6, HAIR),
  ]).getPoints(48);
  const g = new THREE.LatheGeometry(profile, 40);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setX(i, pos.getX(i) + sweep(pos.getY(i)));
    pos.setZ(i, pos.getZ(i) * 0.55);
  }
  g.computeVertexNormals();
  return g;
}

/** Strands of hair: dark at the tip (wet with ink), warm brown towards the ferrule. */
function makeBristles(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 256, 0, 0);
  g.addColorStop(0, '#0E1F54');
  g.addColorStop(0.3, '#251712');
  g.addColorStop(0.75, '#5A3B2A');
  g.addColorStop(1, '#2A1C16');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 3) {
    ctx.fillStyle = x % 2 ? 'rgba(214,170,130,0.22)' : 'rgba(0,0,0,0.32)';
    ctx.fillRect(x, 0, 1.4, 256);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Soft elongated shadow, drawn once to a canvas. */
function makeShadow(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(14,31,84,1)');
  g.addColorStop(0.55, 'rgba(14,31,84,0.55)');
  g.addColorStop(1, 'rgba(14,31,84,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function LinerBrush() {
  const hair = useMemo(makeHair, []);
  const bristles = useMemo(makeBristles, []);
  const shadow = useMemo(makeShadow, []);
  const ferrule = useMemo(
    () => [v2(0, 76), v2(5.8, 76), v2(5.9, 90), v2(6.3, 92), v2(6.3, 114), v2(6.9, 122), v2(0, 122)],
    [],
  );
  const handle = useMemo(
    () => [v2(0, 122), v2(6.7, 122), v2(7, 140), v2(8.8, 180), v2(9.6, 202), v2(8.6, 226), v2(5.4, 260), v2(3.4, 282), v2(2.2, 286), v2(0, 287)],
    [],
  );
  useEffect(() => () => { hair.dispose(); bristles.dispose(); shadow.dispose(); }, [hair, bristles, shadow]);

  const silver = <meshPhysicalMaterial color="#DDE0E6" metalness={0.95} roughness={0.2} />;
  const crimp = (y: number) => (
    <mesh position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[6.3, 0.55, 12, 48]} />
      {silver}
    </mesh>
  );

  return (
    <>
      {/* paper drop shadow: far behind the body so it never slices through it (ortho = same screen spot) */}
      <mesh position={[11, 146, -90]} scale={[24, 306, 1]} renderOrder={-1}>
        <planeGeometry />
        <meshBasicMaterial map={shadow} transparent opacity={0.22} depthWrite={false} toneMapped={false} />
      </mesh>

      <mesh geometry={hair}>
        <meshStandardMaterial map={bristles} roughness={0.55} metalness={0.05} />
      </mesh>
      <mesh>
        <latheGeometry args={[ferrule, 48]} />
        {silver}
      </mesh>
      {crimp(78)}
      {crimp(92)}
      {crimp(96)}
      {/* satin grey handle */}
      <mesh>
        <latheGeometry args={[handle, 64]} />
        <meshPhysicalMaterial color="#5B616B" metalness={0.15} roughness={0.38} clearcoat={0.6} clearcoatRoughness={0.25} />
      </mesh>
      {/* printed stripe along the handle */}
      <mesh position={[0, 176, 8.9]} rotation={[0.04, 0, 0]}>
        <boxGeometry args={[2.2, 46, 0.3]} />
        <meshBasicMaterial color="#14161B" />
      </mesh>
    </>
  );
}

/** Samples points along the pen body and asks the DOM what lies underneath. */
function coversText(x: number, y: number, tilt: number, scale: number): boolean {
  return [40, 100, 160, 220, 275].some((d) => {
    const hit = document.elementFromPoint(x + Math.sin(tilt) * d * scale, y - Math.cos(tilt) * d * scale);
    return !!hit?.closest('p, h2, h3, li, footer');
  });
}

function PenRig() {
  const rig = useRef<THREE.Group>(null);
  const roll = useRef<THREE.Group>(null);
  const size = useThree((s) => s.size);
  const canvas = useThree((s) => s.gl.domElement);
  const stillFor = useRef(0);
  const checkIn = useRef(0);
  useEffect(() => {
    canvas.style.transition = 'opacity 0.35s';
  }, [canvas]);
  const reduced = useReducedMotion();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: PointerEvent) => {
      mouse.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useFrame((_, delta) => {
    const g = rig.current;
    const r = roll.current;
    if (!g || !r) return;
    g.visible = inkStore.ready;
    // Position is exact (the scroll is already lerped upstream) so the nib never leaves the line.
    g.position.set(inkStore.x - window.scrollX - size.width / 2, -(inkStore.y - window.scrollY - size.height / 2), 0);

    const idle = !reduced && Math.abs(inkStore.velocity) < 40 ? 1 : 0;
    const lift = reduced ? 0 : Math.min(1, Math.abs(inkStore.velocity) / 2600);
    const damp = THREE.MathUtils.damp;
    g.rotation.z = damp(g.rotation.z, -penTilt() + mouse.current.x * 3 * DEG * idle, 6, delta);
    g.rotation.x = damp(g.rotation.x, -lift * 22 * DEG + mouse.current.y * 3 * DEG * idle, 5, delta);
    r.rotation.y = damp(r.rotation.y, mouse.current.x * 14 * DEG * idle - 0.1, 4, delta);

    const base = size.width <= 768 ? 0.48 : Math.min(1, Math.max(0.8, size.height / 900));
    g.scale.setScalar(base * (1 + lift * 0.05));

    // Once scrolling stops, the pen turns translucent (gone on phones) if it is lying across copy.
    stillFor.current = Math.abs(inkStore.velocity) < 30 ? stillFor.current + delta : 0;
    checkIn.current -= delta;
    if (checkIn.current <= 0) {
      checkIn.current = 0.2;
      const resting = !inkStore.lead && stillFor.current > 0.35 && window.scrollY > size.height * 0.4 && inkStore.rest < 0.6;
      const opacity = resting && coversText(inkStore.x - window.scrollX, inkStore.y - window.scrollY, penTilt(), base) ? (size.width <= 768 ? '0' : '0.25') : '1';
      if (canvas.style.opacity !== opacity) canvas.style.opacity = opacity;
    }
  });

  return (
    <group ref={rig} rotation={[0, 0, -40 * DEG]}>
      <group ref={roll}>
        <LinerBrush />
      </group>
    </group>
  );
}

export default function PenScene3D({ onContextLost }: { onContextLost: () => void }) {
  return (
    <Canvas
      aria-hidden
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 40 }}
      onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', onContextLost, { once: true })}
    >
      <OrthographicCamera makeDefault position={[0, 0, 500]} zoom={1} near={1} far={1200} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[-300, 400, 300]} color="#FFF8EC" intensity={1.6} />
      <directionalLight position={[350, -100, 120]} color="#CFDFFF" intensity={0.7} />
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={3} color="#FFFFFF" position={[-4, 2, 4]} rotation={[0, -Math.PI / 4, 0.6]} scale={[1.2, 9, 1]} />
        <Lightformer intensity={1.6} color="#FFF1DA" position={[4, 1, 3]} rotation={[0, Math.PI / 4, 0.5]} scale={[0.8, 8, 1]} />
        <Lightformer intensity={1.2} color="#FFF8EC" position={[0, 5, 1]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 3, 1]} />
        <Lightformer intensity={0.7} color="#E9EEFF" position={[0, -4, 2]} rotation={[-Math.PI / 2, 0, 0]} scale={[8, 3, 1]} />
        <Lightformer intensity={0.5} color="#FAFAF7" position={[0, 0, 8]} scale={[10, 10, 1]} />
      </Environment>
      <PenRig />
    </Canvas>
  );
}
