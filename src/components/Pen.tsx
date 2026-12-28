import { Component, Suspense, lazy, useState, type ReactNode } from 'react';
import { PenFallback } from './PenFallback';

const PenScene3D = lazy(() => import('./PenScene3D'));

function hasWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

class WebGLBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <PenFallback /> : this.props.children;
  }
}

export function Pen() {
  const [ok, setOk] = useState(hasWebGL);
  if (!ok) return <PenFallback />;
  return (
    <WebGLBoundary>
      <Suspense fallback={null}>
        <PenScene3D onContextLost={() => setOk(false)} />
      </Suspense>
    </WebGLBoundary>
  );
}
