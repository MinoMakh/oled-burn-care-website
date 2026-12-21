// Prerender every route into static HTML after `react-scripts build`, so the
// page text is in the HTML that crawlers (AdSense review, search engines) fetch,
// instead of an empty <div id="root">. The browser app then replaces it (src/index.js).
//
// Output: build/index.html for "/", build/<route>/index.html for the rest, and
// build/app-shell.html (the original empty shell, kept for reference).
import { build } from 'esbuild';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = path.join(root, 'build');
const BASE_URL = 'https://www.oledburncare.com';

const ssrDir = path.join(root, 'node_modules', '.cache', 'prerender');
const ssrFile = path.join(ssrDir, 'entry.mjs');
await rm(ssrDir, { recursive: true, force: true });
await build({
  entryPoints: [path.join(root, 'src', 'prerender-entry.js')],
  outfile: ssrFile,
  bundle: true,
  platform: 'node',
  format: 'esm',
  packages: 'external',
  jsx: 'automatic',
  loader: { '.js': 'jsx', '.css': 'empty' },
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'warning',
});
const { render, pageMeta } = await import(pathToFileURL(ssrFile).href);

const escapeAttr = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escapeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Replace exactly one match, or fail the build: a silent miss would ship
// pages with the wrong title or canonical URL.
const replaceOnce = (html, pattern, replacement, label) => {
  const matches = html.match(new RegExp(pattern.source, 'g')) || [];
  if (matches.length !== 1) {
    throw new Error(`prerender: expected 1 match for ${label}, found ${matches.length}`);
  }
  return html.replace(pattern, replacement);
};

const shell = await readFile(path.join(buildDir, 'index.html'), 'utf8');
await writeFile(path.join(buildDir, 'app-shell.html'), shell);

for (const [route, meta] of Object.entries(pageMeta)) {
  const url = `${BASE_URL}${route === '/' ? '/' : route}`;
  const appHtml = render(route);
  if (appHtml.length < 500) throw new Error(`prerender: ${route} rendered almost nothing`);

  const ld = (meta.jsonLd || [])
    .map((obj) => `<script type="application/ld+json" data-dynamic-ld="true">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`)
    .join('');

  let html = shell;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${escapeText(meta.title)}</title>${ld}`, 'title');
  html = replaceOnce(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeAttr(meta.description)}"/>`, 'description');
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}"/>`, 'canonical');
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}"/>`, 'og:url');
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeAttr(meta.title)}"/>`, 'og:title');
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeAttr(meta.description)}"/>`, 'og:description');
  html = replaceOnce(html, /<meta property="twitter:url" content="[^"]*"\s*\/?>/, `<meta property="twitter:url" content="${url}"/>`, 'twitter:url');
  html = replaceOnce(html, /<meta property="twitter:title" content="[^"]*"\s*\/?>/, `<meta property="twitter:title" content="${escapeAttr(meta.title)}"/>`, 'twitter:title');
  html = replaceOnce(html, /<meta property="twitter:description" content="[^"]*"\s*\/?>/, `<meta property="twitter:description" content="${escapeAttr(meta.description)}"/>`, 'twitter:description');
  // The <noscript> summary duplicates the prerendered content; drop it.
  html = replaceOnce(html, /<noscript>[\s\S]*?<\/noscript>/, '', 'noscript');
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${appHtml}</div>`, 'root');

  const outDir = route === '/' ? buildDir : path.join(buildDir, route.slice(1));
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, 'index.html'), html);
  console.log(`prerendered ${route} (${appHtml.length} chars)`);
}
