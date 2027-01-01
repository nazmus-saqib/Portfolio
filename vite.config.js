import { cardImages, cardPath } from './src/card-media.js';
import { projectIndex, identifyOverview } from './src/study-index.js';
import { defineConfig } from 'vite';
import { readdirSync, readFileSync } from 'node:fs';
import { home, header, pdf } from './src/portfolio.js';

// Keep original case photos and design evidence at their existing URLs.
// The full galleries are loaded only when a visitor opens a study.
const projectImages = readdirSync('public/projects', {recursive:true})
  .filter(path => !/(^|\/)\./.test(path) && /\.(?:jpe?g|png|webp|svg)$/i.test(path))
  .map(path => 'projects/' + path);

const publicFiles = [
  ...Object.keys(cardImages).map(cardPath),
  pdf, 'resume.html', 'pages/resume.html', 'icons/favicon.svg', 'images/social-preview.png', 'images/portrait.webp', 'images/journey.webp',
  'licenses/dm-sans-OFL.txt', 'licenses/instrument-serif-OFL.txt', 'licenses/three-MIT.txt',
  ...projectImages,
];

export default defineConfig({
  base: '/Portfolio/',
  build: { copyPublicDir: false },
  plugins: [{
    // Ship only card metadata on Home. Fetch the full live studies on demand.
    name: 'study-index',
    apply: 'build',
    transform(_, id) {
      if (!id.endsWith('/src/study-index.js')) return;
      return { code: `export const projectIndex = ${JSON.stringify(projectIndex)};
        export const identifyOverview = ${JSON.stringify(identifyOverview)};`, map: null };
    },
  }, {
    name: 'portfolio-pages',
    transformIndexHtml: {
      order: 'pre',
      handler: html => html.replace('<!--site-header-->', header()).replace('<!--home-->', () => home()),
    },
    generateBundle() {
      for (const fileName of publicFiles) {
        this.emitFile({ type: 'asset', fileName, source: readFileSync(`public/${fileName}`) });
      }
    },
  }],
});
