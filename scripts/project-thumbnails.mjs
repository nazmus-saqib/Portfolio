// Capture the card artwork in a browser. Keep originals, file metadata and any
// off-card information (such as meeting details) out of the preview bundle.
import { chromium } from '@playwright/test';
import { mkdir, readFile } from 'node:fs/promises';
import { cardImages, cardPath } from '../src/card-media.js';

const originals = {
  'suzy-store-setup-lime-ridge-mall': ['suzy-store-setup/images/suzy-pos-and-extender.webp', '50% 46%'],
  'retail-health-checks': ['retail-health-checks/images/retail-day11-network-rack.webp', '50% 39%'],
  'industrial-network-support': ['industrial-network-support/images/industrial-rj45-tools.jpg', '50% 44%'],
  'mideast-fashion': ['mideast-fashion/images/storefront-homepage.jpg', 'center top'],
  convay: ['convay/images/convay.webp', 'left top'],
  qare: ['qare/images/qare.webp', 'center top'],
  ereturn: ['ereturn/images/ereturn.webp', 'center 30%'],
  biwta: ['biwta/images/biwta.webp', 'center top'],
  signfy: ['signfy/images/signfy.webp', 'center'],
};

await mkdir('public/images/cards', {recursive:true});
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try {
  const page = await browser.newPage({viewport:{width:880,height:420}});
  for (const id of Object.keys(cardImages)) {
    const [path,position] = originals[id];
    const url = 'data:image/'+(path.endsWith('jpg')?'jpeg':'webp')+';base64,'+(await readFile('public/projects/'+path)).toString('base64');
    const dashboard = id === 'convay';
    await page.setContent(`<style>
      body { margin:0; overflow:hidden; background:#f1f8ff; }
      img {display:block; width:100%; height:100%; object-fit:cover; object-position:${position};}
      .overview { width:1440px; height:1046px; }
    </style><img class="${dashboard ? 'overview' : ''}" alt="" src="${url}">`);
    await page.locator('img').evaluate(img=>img.decode());
    await page.screenshot({path:'public/'+cardPath(id),type:'jpeg',quality:89});
  }
} finally {
  await browser.close();
}
