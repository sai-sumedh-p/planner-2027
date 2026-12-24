import { continueRender, delayRender, staticFile } from 'remotion';

/** Mona Sans, the app's own font, from the app's own file. */
export const FONT = '"Mona Sans", system-ui, sans-serif';

if (typeof document !== 'undefined') {
  const wait = delayRender('Loading Mona Sans');
  const face = new FontFace('Mona Sans', `url(${staticFile('app/fonts/mona-sans.woff2')}) format("woff2")`, { weight: '200 900', stretch: '75% 125%' });
  face.load().then((f) => { document.fonts.add(f); continueRender(wait); }).catch((e) => { throw e; });
}
