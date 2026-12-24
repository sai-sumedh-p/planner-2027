import { Easing, interpolate } from 'remotion';
import timeline from '../stage/timeline.json';

/** When everything happens, in seconds. The app's stage reads the same file. */
export const TL = timeline;
export const FPS = timeline.fps;
export const SECONDS = timeline.seconds;

export const expo = Easing.out(Easing.exp);
export const snap = Easing.bezier(0.16, 1, 0.3, 1);
export const leave = Easing.bezier(0.7, 0, 0.84, 0);

/** 0 before `from`, 1 after `to`, eased in between. */
export const at = (t: number, from: number, to: number, easing: (x: number) => number = (x) => x) =>
  interpolate(t, [from, to], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing });

export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
