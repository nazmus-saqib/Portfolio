// Original drawings for work without a public-facing screenshot or photo.
import { booth } from './featured-art.js';

const check = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r/14})" stroke="white" stroke-width="2.6">
  <circle r="14" fill="#00897f"/><path d="m-6 0 4 4 8-9"/>
</g>`;

function invoice(x, y, angle, colour) {
  return `<g transform="translate(${x} ${y}) skewY(${angle})">
    <path d="M0 0h64l14 14v84H0Z" transform="translate(0 4)" fill="#9acdef"/>
    <path d="M0 0h64l14 14v84H0Z" fill="white"/>
    <path d="M64 0v14h14Z" fill="#cee8fa"/>
    <path d="M9 10h28v6H9zm0 24h60v7H9z" stroke="none" fill="${colour}"/>
    <path d="M9 24h18m22 0h20M9 48h23m20 0h17M9 56h29m14 0h17M9 64h20m23 0h17" stroke="#7fa6c6" stroke-width="2.5"/>
    <path d="M9 73h60" stroke="#b2d4ef"/>
    <path d="M9 85h20m19 0h20" stroke="${colour}" stroke-width="4"/>
  </g>`;
}

function investigate() {
  return `${invoice(54,12,11,'#147ccd')}${invoice(165,26,-11,'#099489')}
    <path d="M145 49h10m-10 0 4-4m-4 4 4 4m6-4-4-4m4 4-4 4" stroke="#1387d6"/>
    <g transform="translate(188 78)">
      <path d="m18 23 45 36" stroke="#a3cde7" stroke-width="13"/>
      <g transform="rotate(38)">
        <rect x="25" y="-5" width="18" height="10" fill="#c4e5fc"/>
        <rect x="38" y="-7" width="48" height="14" rx="5" fill="#146eb7"/>
        <path d="M45-6V6"/><path d="M52-3h24" stroke="#91d6ff"/>
      </g>
      <circle r="33" fill="#208bd3"/><circle r="27" fill="#effbff"/>
      <g transform="skewY(-11)" stroke-width="4">
        <path d="M-14-10H8m-22 9h29" stroke="#79a5cb"/>
        <path d="M-14 10h22" stroke="#ed9432" stroke-width="7"/>
        <path d="M14 6v4m0 6v.2" stroke="#b45713" stroke-width="3"/>
      </g>
      <path d="M-21-7q5-14 20-15" stroke="white" stroke-width="4"/>
    </g>`;
}

function artwork() {
  return `<g transform="translate(76 15) skewY(12)">
      <rect width="93" height="90" x="-4" y="4" rx="4" fill="#91c9ef"/>
      <rect width="93" height="90" rx="4" fill="#fff"/>
      <path d="M10 11h67v49H10z" fill="#dbecfb" stroke="none"/>
      <path d="m10 60 17-22 13 14 14-24 23 32Z" fill="#85afd2" stroke="none"/>
      <path d="M12 70h36m-36 7h22" stroke="#7c9fc0" stroke-width="3"/>
    </g>
    <g transform="translate(141 42) skewY(-13)">
      <rect width="110" height="91" x="4" y="3" rx="4" fill="#8fc3eb"/>
      <rect width="110" height="91" rx="4" fill="white"/>
      <path d="M10 10h90v55H10z" fill="#d9f2ff" stroke="none"/>
      <circle cx="76" cy="26" r="8" fill="#208bd3" stroke="none"/>
      <path d="m10 58 19-24 12 15 14-23 17 24 13-10 15 16v9H10Z" fill="#64cfc1" stroke="none"/>
      <path d="m10 58 19-24 12 15 14-23 6 9-24 30H10Z" fill="#078e89" stroke="none"/>
      <path d="M12 77h42" stroke="#4785b6" stroke-width="4"/>
      <path d="M78 77h19" stroke="#1587d7" stroke-width="6"/>
    </g>
    <g transform="translate(53 99) rotate(-43)">
      <path d="M0 0 13-6h66q4 0 4 5v2q0 5-4 5H13Z" fill="#fff0d8"/>
      <path d="M0 0 6-2v4Z" fill="#183d62"/>
      <path d="M13-6h54V6H13L16 0Z" fill="#f5b84d"/>
      <path d="M16 0h51" stroke="#cd7421"/>
      <path d="M67-6h7V6h-7Z" fill="#93c8ea"/>
    </g>
    ${check(252,30,19)}`;
}

function quote(x, y, angle, bars, selected) {
  const tone = selected ? '#008b80' : '#238ad2';
  return `<g transform="translate(${x} ${y}) skewY(${angle})">
    <rect width="71" height="91" x="3" y="3" rx="5" fill="#91bfe6"/>
    <rect width="71" height="91" rx="5" fill="${selected ? '#7cdbcd' : '#afd8f7'}"/>
    <rect x="6" y="7" width="59" height="78" rx="2" fill="white" stroke-width="1.3"/>
    <path d="M23 12V1h7a5.5 5.5 0 0111 0h7v11Z" fill="${tone}"/>
    <path d="M15 22h23m-23 7h39" stroke="#8fb4d4" stroke-width="3"/>
    <g stroke="none" fill="${tone}">
      ${bars.map((height,i)=>`<rect x="${15+i*16}" y="${64-height}" width="10" height="${height}" rx="1.5" opacity="${i===1?1:.57}"/>`).join('')}
    </g>
    <path d="M15 75h12m16 0h12" stroke="${tone}" stroke-width="3"/>
  </g>`;
}

function suppliers() {
  return `<path d="M66 103v10q0 13 12 13h161q12 0 12-13v-10" stroke="#2587c8" stroke-dasharray="4 5"/>
    ${quote(31,12,10,[12,19,25],false)}
    ${quote(215,25,-10,[13,26,17],false)}
    ${quote(123,27,0,[14,24,12],true)}
    ${check(159,119,17)}`;
}

function parcel(x, y, size=1) {
  return `<g transform="translate(${x} ${y}) scale(${size})">
    <path d="m0 10 20-10 29 7-20 10Z" fill="#fff3cd"/>
    <path d="m0 10 29 7v27L0 37Z" fill="#f4cb82"/>
    <path d="m29 17 20-10v27L29 44Z" fill="#d49a56"/>
    <path d="M11 13 31 3l7 1-20 10v8l-7-2Z" fill="#fffae6" stroke="none"/>
    <path d="M4 29l11 3m-11 1 7 2" stroke="#8d6234" stroke-width="1.4"/>
  </g>`;
}

function city(x, y, buildings, tone) {
  return `<g transform="translate(${x} ${y})">
    <path d="M-46 0 0-16 46 0v6L0 22-46 6Z" fill="#9bc9ef"/>
    <path d="M-46 0 0-16 46 0 0 16Z" fill="#edf9ff"/>
    ${buildings.map(([x,y,h])=>`<g transform="translate(${x} ${y-h})">
      <path d="M0 0 9-4l19 5-9 4Z" fill="white"/>
      <path d="m0 0 19 5v${h}l-19-5Z" fill="#c9eafa"/>
      <path d="m19 5 9-4v${h}l-9 4Z" fill="${tone}"/>
      <path d="${Array.from({length:Math.floor((h-5)/7)},(_,i)=>`M5 ${7+i*7}l3 1m4 1 3 1`).join('')}" stroke="#367aad" stroke-width="2.8"/>
    </g>`).join('')}
    <path d="M0-67q-14-14-14-24a14 14 0 0 1 28 0q0 10-14 24Z" stroke="#fff" fill="${tone}"/>
    <circle cy="-91" r="5.5" fill="white" stroke="none"/>
  </g>`;
}

function multiCity() {
  return `<path d="M68 54Q159-16 250 54" stroke="#1686d4" stroke-width="2.6" stroke-dasharray="5 6"/>
    <path d="M85 104q35 18 75 18t75-18" stroke="#008b80" stroke-width="2.4" stroke-dasharray="5 6"/>
    ${city(65,116,[[-9,-4,51],[-29,2,32],[4,6,22]],'#147ccd')}
    ${city(255,116,[[4,-2,42],[-28,-2,22],[-11,8,55]],'#008b80')}
    ${parcel(125,64,1.4)}`;
}

function warehouse() {
  const bins = [0,1].map(row => [0,1].map(col=>parcel(9+col*44,4+row*35,.73)).join('')).join('');
  return `<g transform="translate(38 17) skewY(8)">
      <path d="m0 0 18-9h95L95 0Z" fill="#e3f4ff"/>
      <path d="m95 0 18-9v79l-18 9Z" fill="#3e8ac1"/>
      <path d="M0 0h95v79H0Z" fill="#e8f6ff"/>
      ${bins}
      <path d="M0 0h95v6H0zm0 37h95v6H0zm0 36h95v6H0Z" fill="#367aad"/>
      <path d="M0 0h6v84H0zm89 0h6v84h-6Z" fill="#135d90"/>
    </g>
    <g transform="translate(99 78) skewY(9)">
      <path d="M8 22v17h6V22m120 0v17h6V22" fill="#296f9b"/>
      <path d="M0 17 24 0h147l-24 17Z" fill="#e5f5ff"/>
      <path d="M0 17h147v10H0Z" fill="#61c7be"/>
      <path d="m147 17 24-17v10l-24 17Z" fill="#2477ab"/>
      <path d="${Array.from({length:16},(_,i)=>`M${5+i*9} 17l24-17`).join('')}" stroke="#467da8"/>
      <path d="M4 21h138" stroke="white"/>
    </g>
    ${parcel(124,55,.91)}${parcel(182,64,.88)}
    <path d="M236 97V72l14-6 32 5v25l-14 8Z" fill="#a7d5f4"/>
    <path d="m236 72 32 7 14-8-32-5Z" fill="#effaff"/>
    <path d="M268 79v25l14-8V71Z" fill="#1878b9"/>
    <path d="m259 70-17-44-42 15" stroke-width="17"/>
    <path d="m259 70-17-44-42 15" stroke="#208bd3" stroke-width="13"/>
    <circle cx="242" cy="26" r="12" fill="#bae3fe"/>
    <circle cx="242" cy="26" r="5" fill="#1984c9"/>
    <path d="M196 40h9v13h-9Z" fill="#a5d5f4"/>
    <path d="M189 64v-6l7-5h9l8 5v6" stroke-width="4"/>
    <circle cx="200" cy="41" r="7" fill="#68d0c4"/>`;
}

function responsive() {
  return `<path d="m88 117 25-10 56 11-26 12Z" fill="#d5e9fa"/>
    <path d="m88 117 55 13v5l-55-13Zm55 13 26-12v5l-26 12Z" fill="#7eabd0"/>
    <path d="M113 80l27 6v29l-27-5Z" fill="#b2d4ed"/>
    <path d="m140 86 6-2v28l-6 3Z" fill="#2775af"/>
    <g transform="translate(42 10) skewY(10)">
      <rect width="168" height="79" rx="6" x="6" y="-4" fill="#88c7ed"/>
      <rect width="168" height="79" rx="6" fill="#164c77"/>
      <rect width="156" height="67" rx="2" x="6" y="6" fill="white" stroke="none"/>
      <path d="M6 6h156v11H6Z" fill="#309bdf" stroke="none"/>
      <path d="M12 11h.1m5 0h.1m5 0h.1" stroke="white" stroke-width="3"/>
      <path d="M12 23h25v44H12Zm31 0h51v15H43Zm56 0h55v15H99Z" stroke="none" fill="#cbe7fa"/>
      <path d="M16 31h16m-16 7h9m-9 7h11m-11 7h9M49 30h21m36 0h28" stroke="#4d90bd" stroke-width="2.5"/>
      <path d="M44 60l11-5 8 3 10-11 9 5 12-9" stroke="#008b80" stroke-width="3"/>
      <path d="M107 64v-9m11 9V48m11 16V54m11 10V45" stroke="#32afa9" stroke-width="6"/>
    </g>
    <g transform="translate(222 52) skewY(-12)">
      <rect width="47" height="87" rx="7" x="-4" y="-3" fill="#8bc4e9"/>
      <rect width="47" height="87" rx="7" fill="#164c77"/>
      <rect width="39" height="70" rx="3" x="4" y="7" fill="white" stroke="none"/>
      <path d="M4 7h39v10H4Z" fill="#309bdf" stroke="none"/>
      <path d="M8 22h31v13H8Zm0 17h31v13H8Z" fill="#cbe7fa" stroke="none"/>
      <path d="M12 28h16m-16 17h20" stroke="#4d90bd" stroke-width="2.6"/>
      <path d="m10 69 7-7 6 4 7-9 7 3" stroke="#008b80" stroke-width="3"/>
      <path d="M19 82h9" stroke="white"/>
    </g>`;
}

const drawings = new Map([
  ['human-appeal-ris25-promotion', booth],
  ['invoice-investigation', investigate],
  ['change-coordination', artwork],
  ['supplier-coordination', suppliers],
  ['multi-city-event', multiCity],
  ['odin', warehouse],
  ['quantibly', responsive],
]);

export function cardIllustration(id) {
  const draw = drawings.get(id);
  if (!draw) return '';
  return `<svg class="diagram" aria-hidden="true" viewBox="0 0 320 148" fill="none" stroke="#163f63" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">${draw()}</svg>`;
}
