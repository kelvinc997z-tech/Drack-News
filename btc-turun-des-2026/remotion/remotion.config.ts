// Remotion CLI config (render: npx remotion render DrackBTC out/btc-turun-des-2026_remotion.mp4)
import { Config } from '@remotion/cli/config';

// Remotion's own Chrome download is blocked in some networks: use a local Chromium/headless shell.
// Override with REMOTION_BROWSER=/path/to/chrome (or --browser-executable on the CLI). Unset = Remotion downloads its own.
const browser = process.env.REMOTION_BROWSER ?? '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
import fs from 'fs';
if (fs.existsSync(browser)) Config.setBrowserExecutable(browser);

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setCodec('h264');
Config.setPixelFormat('yuv420p');
Config.setColorSpace('bt709');            // standard limited-range yuv420p with bt709 tags (default would tag the JPEG frames as full-range yuvj420p)
Config.setCrf(18);
Config.setAudioCodec('aac');
Config.setAudioBitrate('320k');
Config.setConcurrency(Number(process.env.REMOTION_CONCURRENCY ?? 4));
Config.setOverwriteOutput(true);
