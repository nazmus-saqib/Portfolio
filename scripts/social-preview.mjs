// Render the same vector artwork and local DM Sans used on the site.
// Run with the repository's Playwright browser or set CHROMIUM_PATH.
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { setup, fix, booth } from '../src/featured-art.js';

const font = await readFile('node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2','base64');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const page = await browser.newPage({ viewport: { width:1200, height:630 } });
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8">
    <style>
      @font-face { font-family:DM; font-weight:100 1000; src:url(data:font/woff2;base64,${font}) }
      body { margin:0; padding:60px 68px; font-family:DM; color:#112f4c; }
      header { display:flex; align-items:center; justify-content:space-between; padding-bottom:24px; border-bottom:2px solid #d3e3ee; }
      strong { font-size:44px; letter-spacing:-3px; font-weight:840 }
      span { color:#096bb8 }
      p { font-size:28px; color:#08746b; font-weight:630; margin:0; }
      h1 { font-size:78px; font-weight:750; letter-spacing:-3.4px; margin:35px 0 4px; }
      h2 { font-size:38px; font-weight:540; margin:0; letter-spacing:-1px; color:#3b5972 }
      main { display:flex; gap:22px; margin-top:54px; }
      div { flex:1; border-radius:19px; padding:19px 10px; background:#eaf5ff; }
      div:nth-child(2){ background:#e6f7f4 }
      div:last-child{ background:#eff2ff }
      svg { display:block; width:100% }
    </style>
    <header><strong>saqib<span>.</span></strong><p>Hamilton + GTA</p></header>
    <h1>Molla Nazmus Saqib</h1>
    <h2>Project Coordination &amp; IT Field Support</h2>
    <main>${[setup,fix,booth].map(draw=>`<div><svg viewBox="0 0 320 148" fill="none" stroke="#163f63" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">${draw()}</svg></div>`).join('')}</main>
  </html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path:'public/images/social-preview.png' });
} finally {
  await browser.close();
}
