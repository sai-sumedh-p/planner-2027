import { Composition } from 'remotion';
import { Promo } from './Promo';
import { FPS, SECONDS } from './timeline';

export const Root: React.FC = () => (
  <Composition id="Promo" component={Promo} width={1080} height={1920} fps={FPS} durationInFrames={FPS * SECONDS} />
);
