import { build } from 'vite';
import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

// Create a static illustration locally without adding WebGL to the critical path.
const bundle=await build({configFile:false,logLevel:'error',build:{
  write:false,lib:{entry:'scripts/portrait-scene.js',formats:['iife'],name:'Portrait'}
}});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']});
try {
  const page=await browser.newPage();
  page.on('pageerror',e=>console.error(e));
  await page.addScriptTag({content:bundle[0].output[0].code});
  const url=await page.locator('canvas').evaluate(canvas=>canvas.toDataURL('image/webp',.95));
  await writeFile('public/images/portrait.webp',Buffer.from(url.split(',')[1],'base64'));
} finally {
  await browser.close();
}
