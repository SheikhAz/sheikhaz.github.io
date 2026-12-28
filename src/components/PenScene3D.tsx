import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrthographicCamera } from '@react-three/drei';
import * as THREE from 'three';
import { inkStore } from '../hooks/inkStore';
import { useReducedMotion } from '../hooks/useMediaQuery';
import { penTilt } from './penMotion';

const DEG = Math.PI / 180;
const v2 = (x: number, y: number) => new THREE.Vector2(x, y);

/** Pointed steel nib, tip exactly at the origin, gently curved around the pen axis. */
function makeNib(): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(1.8, 8, 9, 20, 8.6, 30);
  s.bezierCurveTo(8.4, 34, 6, 37, 6.4, 46);
  s.lineTo(-6.4, 46);
  s.bezierCurveTo(-6, 37, -8.4, 34, -8.6, 30);
  s.bezierCurveTo(-9, 20, -1.8, 8, 0, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: true, bevelThickness: 0.6, bevelSize: 0.4, bevelSegments: 3, curveSegments: 24 });
  g.translate(0, 0, -0.5);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    pos.setZ(i, pos.getZ(i) + 3.4 * Math.min(1, pos.getY(i) / 22) - x * x * 0.055);
  }
  g.computeVertexNormals();
  return g;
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

function FountainPen() {
  const nib = useMemo(makeNib, []);
  const shadow = useMemo(makeShadow, []);
  const barrel = useMemo(
    () => [v2(0, 92), v2(11.4, 92), v2(12.4, 100), v2(12.6, 130), v2(12, 180), v2(10.4, 226), v2(9.6, 236), v2(8, 243), v2(5, 247.5), v2(0, 249)],
    [],
  );
  const grip = useMemo(() => [v2(0, 43), v2(7.6, 43), v2(8, 48), v2(8.2, 62), v2(9.2, 76), v2(10.8, 86), v2(0, 86)], []);
  useEffect(() => () => { nib.dispose(); shadow.dispose(); }, [nib, shadow]);

  const steel = <meshPhysicalMaterial color="#D8DCE3" metalness={0.96} roughness={0.14} />;
  const chrome = <meshPhysicalMaterial color="#E6E9EF" metalness={0.98} roughness={0.12} />;
  const lacquer = <meshPhysicalMaterial color="#0F1D4A" metalness={0.18} roughness={0.18} clearcoat={1} clearcoatRoughness={0.08} />;
  const ring = (y: number, radius: number, h: number) => (
    <mesh position={[0, y, 0]}>
      <cylinderGeometry args={[radius, radius, h, 48]} />
      {chrome}
    </mesh>
  );

  return (
    <>
      {/* paper drop shadow: far behind the body so it never slices through it (ortho = same screen spot) */}
      <mesh position={[11, 128, -90]} scale={[30, 270, 1]} renderOrder={-1}>
        <planeGeometry />
        <meshBasicMaterial map={shadow} transparent opacity={0.22} depthWrite={false} toneMapped={false} />
      </mesh>

      <mesh geometry={nib}>{steel}</mesh>
      {/* feed */}
      <mesh position={[0, 31, 0.6]}>
        <cylinderGeometry args={[5.2, 2.2, 30, 24]} />
        <meshStandardMaterial color="#10131C" roughness={0.5} />
      </mesh>
      {/* slit + breather hole */}
      <mesh position={[0, 13, 4.5]} rotation={[0.05, 0, 0]}>
        <boxGeometry args={[0.7, 22, 0.3]} />
        <meshBasicMaterial color="#2B303C" />
      </mesh>
      <mesh position={[0, 26, 4.9]}>
        <circleGeometry args={[1.8, 24]} />
        <meshBasicMaterial color="#141824" />
      </mesh>
      {/* wet ink bead */}
      <mesh position={[0, 1.2, 0.8]}>
        <sphereGeometry args={[1.9, 24, 24]} />
        <meshPhysicalMaterial color="#0E1F54" roughness={0.04} clearcoat={1} />
      </mesh>

      <mesh>
        <latheGeometry args={[grip, 48]} />
        <meshPhysicalMaterial color="#162247" roughness={0.38} metalness={0.2} clearcoat={0.5} />
      </mesh>
      {ring(44, 8.6, 3.5)}
      {ring(89, 12, 7)}
      <mesh>
        <latheGeometry args={[barrel, 64]} />
        {lacquer}
      </mesh>
      {ring(150, 12.8, 2.4)}
      {ring(228, 10.8, 4.5)}
      {/* pocket clip */}
      <mesh position={[9.5, 196, 8]} rotation={[0, 0, 0.025]}>
        <capsuleGeometry args={[1.7, 62, 6, 16]} />
        {chrome}
      </mesh>
    </>
  );
}

/** Samples points along the pen body and asks the DOM what lies underneath. */
function coversText(x: number, y: number, tilt: number, scale: number): boolean {
  return [40, 90, 140, 190, 235].some((d) => {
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

    if (inkStore.hidden) {
      canvas.style.opacity = '0';
      checkIn.current = 0;
      return;
    }

    // Once scrolling stops, the pen turns translucent (gone on phones) if it is lying across copy.
    stillFor.current = Math.abs(inkStore.velocity) < 30 ? stillFor.current + delta : 0;
    checkIn.current -= delta;
    if (checkIn.current <= 0) {
      checkIn.current = 0.2;
      const resting = stillFor.current > 0.35 && window.scrollY > size.height * 0.4 && inkStore.rest < 0.6;
      const opacity = resting && coversText(inkStore.x - window.scrollX, inkStore.y - window.scrollY, penTilt(), base) ? (size.width <= 768 ? '0' : '0.25') : '1';
      if (canvas.style.opacity !== opacity) canvas.style.opacity = opacity;
    }
  });

  return (
    <group ref={rig} rotation={[0, 0, -40 * DEG]}>
      <group ref={roll}>
        <FountainPen />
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
