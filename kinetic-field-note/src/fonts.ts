import {loadFont} from '@remotion/fonts';
import {continueRender, delayRender, staticFile} from 'remotion';

/**
 * IBM Plex is served from public/fonts, not from Google's CDN, so a render is
 * reproducible offline and never races a network fetch.
 */
const handle = delayRender('Loading IBM Plex');

Promise.all([
  loadFont({
    family: 'IBM Plex Sans',
    url: staticFile('fonts/IBMPlexSans-Bold.woff2'),
    format: 'woff2',
    weight: '700',
    display: 'block',
  }),
  loadFont({
    family: 'IBM Plex Mono',
    url: staticFile('fonts/IBMPlexMono-Medium.woff2'),
    format: 'woff2',
    weight: '500',
    display: 'block',
  }),
])
  .then(() => continueRender(handle))
  .catch((err) => {
    throw new Error(`Could not load IBM Plex from public/fonts: ${err}`);
  });
