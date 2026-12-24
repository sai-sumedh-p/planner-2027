import { cpSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { Config } from '@remotion/cli/config';

// Sharp text and a real GPU for the lake.
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(96);
Config.setCodec('h264');
Config.setCrf(16);
Config.setPixelFormat('yuv420p');
Config.setColorSpace('bt709');
Config.setChromiumOpenGlRenderer('angle');
Config.setConcurrency(4);
Config.setDelayRenderTimeoutInMilliseconds(60000);
Config.setOverwriteOutput(true);

// Windows can't start a program from a very long folder path. If this project sits that deep,
// use a copy of Remotion's video encoder from the temp folder instead.
const encoder = path.join(process.cwd(), 'node_modules', '@remotion', 'compositor-win32-x64-msvc');
if (process.platform === 'win32' && encoder.length > 225 && existsSync(encoder)) {
  const near = path.join(tmpdir(), 'remotion-encoder-4.0.551');
  if (!existsSync(path.join(near, 'ffmpeg.exe'))) cpSync(encoder, near, { recursive: true });
  Config.setBinariesDirectory(near);
}

// Use the Chrome that is already on this computer. Without it, Remotion downloads its own the first time.
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
if (existsSync(chrome)) {
  Config.setBrowserExecutable(chrome);
  Config.setChromeMode('chrome-for-testing');
}
