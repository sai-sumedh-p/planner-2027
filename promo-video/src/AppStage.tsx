import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AbsoluteFill, cancelRender, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion';

type Stage = { seek: (frame: number) => void; ready: Promise<boolean> };

/** The app is laid out for a phone 390 px wide, then shown at the size of the video. */
const PHONE = 390;
const SCALE = 1080 / PHONE;

/**
 * The real planner, running in a frame of its own. For every frame of the video it is told which
 * moment to show (see stage/stage.js) and draws it with its own components, styles and lake.
 */
export const AppStage: React.FC = () => {
  const frame = useCurrentFrame();
  const ref = useRef<HTMLIFrameElement>(null);
  const [stage, setStage] = useState<Stage | null>(null);
  const [wait] = useState(() => delayRender('Opening the real app'));

  const open = useCallback(() => {
    const promo = (ref.current?.contentWindow as unknown as { promo?: Stage } | null)?.promo;
    if (!promo) return;
    promo.ready.then(() => setStage(promo)).catch(cancelRender);
  }, []);
  useEffect(() => { if (stage) continueRender(wait); }, [stage, wait]);
  useLayoutEffect(() => { stage?.seek(frame); }, [stage, frame]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0b111f', overflow: 'hidden' }}>
      <iframe ref={ref} onLoad={open} title="Planner 2027" src={staticFile('app/index.html')} tabIndex={-1}
        style={{ width: PHONE, height: 1920 / SCALE, border: 0, transform: `scale(${SCALE})`, transformOrigin: '0 0', pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};
