import { useEffect, useRef, useState } from 'react';
import type { Project } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useMediaQuery';
import { Poster } from './Posters';

interface Props {
  project: Project;
}

/** Plays while its card is on screen, pauses when it slides away. */
function Recording({ src, label, position, visible, onFail }: { src: string; label: string; position: string; visible: boolean; onFail: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [waiting, setWaiting] = useState(false);
  // some phones refuse autoplay in low power mode: the screenshot simply stays
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const el = video.current!;
    el.src = src;
    // removing the element alone can leave the download running
    return () => {
      el.pause();
      el.removeAttribute('src');
      el.load();
    };
  }, [src]);

  useEffect(() => {
    const el = video.current!;
    if (!visible) {
      el.pause();
      return;
    }
    el.play().catch((e: DOMException) => {
      if (e.name === 'NotAllowedError') setBlocked(true);
    });
  }, [visible]);

  return (
    <>
      <video
        ref={video}
        aria-label={label}
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        onPlaying={() => { setStarted(true); setWaiting(false); setBlocked(false); }}
        onWaiting={() => setWaiting(true)}
        onError={onFail}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${position} ${started ? 'opacity-100' : 'opacity-0'}`}
      />
      {visible && !blocked && (!started || waiting) && (
        <span role="status" aria-label="Loading recording" className="pointer-events-none absolute left-1/2 top-1/2 -ml-4 -mt-4 h-8 w-8 animate-spin rounded-full border-[3px] border-white/40 border-t-white drop-shadow-[0_0_3px_rgba(0,0,0,0.8)]" />
      )}
    </>
  );
}

/** Screenshot first, then the screen recording fades in over it. */
export function LivePreview({ project }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [load, setLoad] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  // load on first sight, then keep the element: recreating it would request the file again
  useEffect(() => {
    if (visible) setLoad(true);
  }, [visible]);

  // the recording is cropped the same way as the screenshot, so the crossfade lines up
  const position = project.id === 'mllab' || project.id === 'cloudkeeper' ? 'object-center' : 'object-left-top';

  return (
    <div ref={box} className="relative aspect-[960/444] overflow-hidden rounded-t-[7px] bg-black">
      {project.image ? (
        <img src={project.image} alt={`${project.title} home page`} draggable={false} className={`h-full w-full object-cover ${position}`} />
      ) : (
        <Poster id={project.id} />
      )}
      {load && !reduced && project.video && !failed && (
        <Recording src={project.video} label={`${project.title} screen recording`} position={position} visible={visible} onFail={() => setFailed(true)} />
      )}
      {failed && (
        <a href={project.url} target="_blank" rel="noopener noreferrer" className="absolute bottom-2 right-2 rounded-full bg-pill px-4 py-2 text-[13px] font-medium text-white shadow-lg">
          Open website
        </a>
      )}
    </div>
  );
}