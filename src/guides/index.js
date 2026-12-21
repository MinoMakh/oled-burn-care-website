// Registry of the long-form guides at /guides/<slug>. Routes, pageMeta (and so the
// prerendered pages), the /guides index and the links on Home, Learn and the footer
// all come from this list.
import burnInVsRetention from './burn-in-vs-image-retention';
import canBeFixed from './can-oled-burn-in-be-fixed';
import samsungGalaxy from './samsung-galaxy-burn-in';
import pixelIphone from './pixel-iphone-burn-in';
import oledTv from './oled-tv-burn-in-settings';
import oledMonitor from './oled-monitor-burn-in';
import usedCheck from './check-used-oled-for-burn-in';

export const GUIDES = [burnInVsRetention, canBeFixed, samsungGalaxy, pixelIphone, oledTv, oledMonitor, usedCheck];

export const getGuide = (slug) => GUIDES.find((g) => g.slug === slug);

export const formatDate = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
