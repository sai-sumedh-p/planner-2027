import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { AppStage } from './AppStage';
import { EndCard } from './EndCard';
import { Hook } from './Hook';
import { TL } from './timeline';

/**
 * One continuous shot over the app's own lake.
 *
 *   0 - 3 s   the hook, in moving type
 *   3 - 11 s  the real app: five habits are ticked, then one streak climbs from 12 to 100 days
 *  11 - 15 s  the end card
 */
export const Promo: React.FC = () => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const f = (seconds: number) => Math.round(seconds * fps);
  return (
    <AbsoluteFill style={{ backgroundColor: '#0b111f' }}>
      <Sequence name="The real app" layout="none"><AppStage /></Sequence>
      <Sequence name="Scene 1: hook" durationInFrames={f(TL.ui[1])} layout="none"><Hook t={t} /></Sequence>
      <Sequence name="Scene 3: end card" from={f(TL.close[1])} layout="none"><EndCard t={t} /></Sequence>
    </AbsoluteFill>
  );
};
