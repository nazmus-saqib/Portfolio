import { build } from 'vite';
import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

// The compact journey button shows the actual scene without a live WebGL context.
const output = await build({configFile:false, logLevel:'error', build:{
  write:false, lib:{entry:'src/world.js', formats:['iife'], name:'Career'}
}});
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']});
try {
  const page = await browser.newPage({viewport:{width:530,height:421}});
  await page.setContent('<div style="position:relative;width:530px;height:421px"></div>');
  await page.addScriptTag({content:output[0].output[0].code});
  const poster = await page.evaluate(() => {
    const container = document.querySelector('div');
    const world = Career.createWorld({container, homeMap:true, reducedMotion:true});
    const picture = container.querySelector('canvas').toDataURL('image/webp',.88);
    world.dispose();
    return picture;
  });
  await writeFile('public/images/journey.webp',Buffer.from(poster.split(',')[1],'base64'));
} finally {
  await browser.close();
}
