/**
 * Post-build prerender — writes real HTML for each portfolio route so crawlers
 * (and ChatGPT) can read content without executing JavaScript.
 *
 * Usage: node scripts/prerender.mjs  (run after `vite build`)
 */

import { build } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { getPrerenderRoutes, getRouteMeta } from '../src/data/routes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'src/dist');
const ssrOutDir = path.resolve(rootDir, 'src/dist-ssr');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function applyMeta(template, { title, description }) {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);

  if (html.includes('name="description"')) {
    html = html.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeHtml(description)}">`
    );
  } else {
    html = html.replace(
      '</head>',
      `    <meta name="description" content="${escapeHtml(description)}">\n</head>`
    );
  }

  // Ensure Open Graph tags exist for link previews
  const ogTags = [
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
  ].join('\n    ');

  html = html.replace(/<meta property="og:title"[^>]*>\s*/g, '');
  html = html.replace(/<meta property="og:description"[^>]*>\s*/g, '');
  html = html.replace('</head>', `    ${ogTags}\n</head>`);

  return html;
}

function injectApp(template, appHtml) {
  if (template.includes('<!--app-html-->')) {
    return template.replace('<!--app-html-->', appHtml);
  }
  return template.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${appHtml}</div>`
  );
}

async function writeRoute(template, url, render) {
  const { html: appHtml } = render(url);
  const meta = getRouteMeta(url);
  let documentHtml = applyMeta(template, meta);
  documentHtml = injectApp(documentHtml, appHtml);

  const outPath =
    url === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, url.replace(/^\//, ''), 'index.html');

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, documentHtml, 'utf8');
  console.log(`  prerendered ${url} → ${path.relative(rootDir, outPath)}`);
}

async function main() {
  console.log('Building SSR bundle…');
  await build({
    configFile: false,
    root: path.resolve(rootDir, 'src'),
    plugins: [react(), tailwindcss()],
    build: {
      ssr: path.resolve(rootDir, 'src/entry-server.jsx'),
      outDir: ssrOutDir,
      emptyOutDir: true,
      sourcemap: false,
    },
    logLevel: 'warn',
  });

  const ssrEntry = pathToFileURL(path.join(ssrOutDir, 'entry-server.js')).href;
  const { render } = await import(ssrEntry);

  const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');
  const routes = getPrerenderRoutes();

  console.log(`Prerendering ${routes.length} routes…`);
  for (const url of routes) {
    await writeRoute(template, url, render);
  }

  // Keep SSR bundle out of deploy artifact
  await fs.rm(ssrOutDir, { recursive: true, force: true });
  console.log('Prerender complete.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
