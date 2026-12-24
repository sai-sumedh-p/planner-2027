import { AbsoluteFill, Img, staticFile } from 'remotion';
import { FONT } from './fonts';
import { at, expo, mix, TL } from './timeline';

const Up: React.FC<{ t: number; from: number; by?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ t, from, by = 46, children, style }) => {
  const p = at(t, from, from + 0.6, expo);
  return <div style={{ opacity: at(t, from, from + 0.22), transform: `translateY(${mix(by, 0, p)}px)`, ...style }}>{children}</div>;
};

/** 11 to 15 seconds: the name, one line, and where to get it. */
export const EndCard: React.FC<{ t: number }> = ({ t }) => {
  const { name, line, cta, url } = TL.end;
  if (t < name - 0.05) return null;
  const wide = at(t, name, name + 0.95, expo), pulse = t > cta + 0.9 ? Math.max(0, Math.sin((t - cta - 0.9) * Math.PI / 0.8)) * 0.022 : 0;
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: '#fff', textAlign: 'center', textShadow: '0 4px 50px rgba(4,9,22,.6)' }}>
      <AbsoluteFill style={{ background: 'radial-gradient(52% 19% at 47% 46%, rgba(9,11,28,.40), transparent), linear-gradient(transparent 70%, rgba(6,10,22,.62) 84%, rgba(6,10,22,.8))', opacity: at(t, name, name + 0.8) }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 372 }}>
        <Up t={t} from={name - 0.04} by={30}><Img src={staticFile('app/icon.png')} style={{ width: 148, height: 148, display: 'block', margin: '0 auto 40px', filter: 'drop-shadow(0 18px 44px rgba(4,9,22,.55))' }} /></Up>
        <Up t={t} from={name}>
          <div style={{ fontSize: 188, fontWeight: 760, fontStretch: `${mix(75, 108, wide)}%`, letterSpacing: '-0.04em', lineHeight: 0.98 }}>Planner<br />2027</div>
        </Up>
        <Up t={t} from={line} style={{ marginTop: 34 }}><div style={{ fontSize: 50, fontWeight: 560, letterSpacing: '-0.015em', lineHeight: 1.28 }}>The habit tracker<br />that lights up your day.</div></Up>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1408 }}>
        <Up t={t} from={cta}>
          <div style={{ display: 'inline-flex', alignItems: 'center', height: 148, padding: '0 82px', borderRadius: 46, background: '#ffb65c', color: '#1a1206', fontSize: 62, fontWeight: 720, letterSpacing: '-0.02em', textShadow: 'none', boxShadow: '0 26px 90px rgba(255,182,92,.42), 0 10px 30px rgba(4,9,22,.4)', transform: `scale(${1 + pulse})` }}>Try it free</div>
        </Up>
        <Up t={t} from={url} style={{ marginTop: 44 }}><div style={{ fontSize: 42, fontWeight: 580, letterSpacing: '-0.01em' }}>sai-sumedh-p.github.io/planner-2027</div></Up>
      </div>
    </AbsoluteFill>
  );
};
