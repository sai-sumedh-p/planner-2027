import { AbsoluteFill } from 'remotion';
import { FONT } from './fonts';
import { at, expo, leave, mix, snap, TL } from './timeline';

const line: React.CSSProperties = { display: 'block', overflow: 'hidden', padding: '0.06em 0.04em 0.12em', margin: '-0.06em -0.04em -0.12em', whiteSpace: 'nowrap' };

/** A line of type that rises out of nothing while its letters widen: Mona Sans has a width axis, so use it. */
const Rise: React.FC<{ t: number; from: number; size: number; colour?: string; wide?: [number, number]; exit?: number; weight?: number; children: string }> = ({ t, from, size, colour = '#fff', wide = [75, 112], exit, weight = 760, children }) => {
  const p = at(t, from, from + 0.52, expo);
  const o = exit === undefined ? 0 : at(t, exit, exit + 0.28, leave);
  return (
    <span style={{ ...line, fontSize: size, lineHeight: 1 }}>
      <span style={{ display: 'inline-block', color: colour, fontWeight: weight, fontStretch: `${mix(wide[0], wide[1], p)}%`, letterSpacing: '-0.035em', lineHeight: 1, transform: `translateY(${mix(118, 0, p) - o * 150}%)` }}>{children}</span>
    </span>
  );
};

/** 0 to 3 seconds: "They wanted $5 for a planner. So I built my own." It's a true story. */
export const Hook: React.FC<{ t: number }> = ({ t }) => {
  const { price, strike, turn, out } = TL.hook;
  const land = at(t, price, price + 0.42, expo), cut = at(t, strike, strike + 0.2, snap), go = at(t, turn - 0.2, turn + 0.05, leave);
  const shake = t > price + 0.05 ? Math.sin((t - price) * 46) * 7 * Math.exp(-(t - price) * 9) : 0;
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: '#fff', textShadow: '0 4px 60px rgba(4,9,22,.55)' }}>
      {t < turn + 0.05 && (
        <div style={{ position: 'absolute', left: 84, right: 60, top: 330, transform: `translateY(${-go * 620}px) scale(${1 - go * 0.08})`, transformOrigin: '0 0', opacity: 1 - go, filter: go > 0 ? `blur(${go * 14}px)` : undefined }}>
          <div style={{ fontSize: 112, fontWeight: 640, letterSpacing: '-0.03em', lineHeight: 1.1, transform: `translateX(${mix(-26, 0, at(t, -0.1, 0.4, expo))}px)` }}>They wanted</div>
          <div style={{ position: 'relative', width: 'fit-content', margin: '6px 0 26px -14px', transform: `translateX(${shake}px)` }}>
            <div style={{ fontSize: 640, fontWeight: 800, lineHeight: 0.86, letterSpacing: '-0.05em', color: '#ffb65c', fontStretch: `${mix(125, 78, land)}%`, opacity: at(t, price - 0.12, price + 0.06) * mix(1, 0.42, cut), transform: `scale(${mix(1.3, 1, land)})`, transformOrigin: '30% 60%', textShadow: '0 0 120px rgba(255,182,92,.45)' }}>$5</div>
            <div style={{ position: 'absolute', left: -20, right: -30, top: '52%', height: 34, borderRadius: 20, background: '#fff', transform: `rotate(-9deg) scaleX(${cut})`, transformOrigin: '0 50%', boxShadow: '0 10px 40px rgba(4,9,22,.5)' }} />
          </div>
          <div style={{ fontSize: 112, fontWeight: 640, letterSpacing: '-0.03em', lineHeight: 1.1, opacity: at(t, price + 0.18, price + 0.36), transform: `translateY(${mix(40, 0, at(t, price + 0.18, price + 0.6, expo))}px)` }}>for a planner.</div>
        </div>
      )}
      {t > turn - 0.02 && (
        <div style={{ position: 'absolute', left: 78, top: 430 }}>
          <Rise t={t} from={turn} size={236} exit={out}>So I</Rise>
          <Rise t={t} from={turn + 0.1} size={236} wide={[75, 106]} exit={out + 0.04}>built my</Rise>
          <Rise t={t} from={turn + 0.24} size={372} colour="#ffb65c" wide={[75, 118]} weight={800} exit={out + 0.08}>own.</Rise>
        </div>
      )}
    </AbsoluteFill>
  );
};
