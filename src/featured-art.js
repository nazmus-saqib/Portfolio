// Hand-drawn components share a shallow three-quarter projection.
function register(x, y, scale, open = false) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M2 80 55 95 98 74 46 62Z" fill="#cadeee" stroke="none"/>
    <path d="m8 67 22-13 57 10-26 15Z" fill="#fff"/>
    <path d="m8 67 53 12v11L8 78Z" fill="#d5eafd"/>
    <path d="m61 79 26-15v10L61 90Z" fill="#91bee6"/>
    <path d="m15 74 39 9" stroke-width="1.2"/>
    <path d="m27 76 12 3" stroke-width="2.5"/>
    ${open ? '<path fill="#edfaff" d="m10 74 47 11-14 9-47-12z"/><path fill="#0b86b5" d="m-4 82 47 12v7l-47-12z"/><path d="m43 94 14-9v7l-14 9zM10 84l11-7m0 9 11-7m0 9 11-7m0 9 10-6"/>' : ''}
    <path d="m23 61 11-6 27 5-12 7Z" fill="#8ebce6"/>
    <path d="m35 45 12 2-1 14-12-2Z" fill="#eaf5ff"/>
    <path d="m47 47 6-3-1 14-6 3Z" fill="#509bd4"/>
    <path d="M3 5 10 1l66 13q3 1 2 5l-4 36-7 4Z" fill="#8ebce6"/>
    <path d="M3 5q-2 0-2 3l-4 34q0 3 3 4l65 14q4 1 4-3l4-35q0-3-3-4Z" fill="#154c78"/>
    <g transform="matrix(1 .2 -.11 1 6 11)" stroke="none">
      <rect width="61" height="31" rx="1" fill="white"/>
      <path d="M0 0h61v6H0z" fill="#1387d6"/>
      <path d="M4 10h17v16H4zm20 0h10v7H24zm0 9h10v7H24z" fill="#bce1fa"/>
      <path d="M38 11h17m-17 5h12" stroke="#709cc5" stroke-width="1.6"/>
      <path d="M38 21h18v6H38z" fill="#14ab99"/>
    </g>
    <path d="m66 67 7-10 17 3-7 11Z" fill="#fafdff"/>
    <path d="m83 71 7-11v6l-7 9-17-4v-4z" fill="#70b0dc"/>
    <path d="m74 60 10 2" stroke="#048978" stroke-width="2.7"/>
  </g>`;
}

const check = '<path d="m-4 0 3 3 5-6"/>';
function marker(x,y) {
  return `<g transform="translate(${x} ${y})"><circle r="9" stroke="white" fill="#008b80"/><g stroke="white" fill="none" stroke-width="2">${check}</g></g>`;
}
export function setup() {
  return `<g fill="none" stroke="#1587d7" stroke-width="2.3">
    <path d="M49 70v12q0 8 12 11l72 18M160 71v35"/>
    <path stroke="#00887b" d="M271 70v10q0 10-10 12l-76 19"/>
    </g>
    ${[17,124,231].map(x=>register(x,11,.77)+marker(x+56,22)).join('')}
    <path fill="#d4e5f2" stroke="none" d="m105 126 97 11 23-12-97-10z"/>
    <path fill="#f6fcff" d="m106 110 25-10 85 8-22 12z"/>
    <path fill="#21659d" d="m106 110 88 10v14l-88-10z"/>
    <path fill="#9bc9ef" d="m194 120 22-12v14l-22 12z"/>
    <g transform="translate(112 115) skewY(6)" stroke="none">
      ${Array.from({length:7},(_,i)=>`<rect x="${i*9}" y="1" width="6" height="5" rx=".6" fill="#d0ebfc"/>`).join('')}
      <circle cx="72" cy="3" r="2.5" fill="#63f5c3"/>
    </g>`;
}
export function fix() {
  return `${register(42,12,1.24,true)}
    <path fill="none" stroke="#114d7c" stroke-width="3.6" d="M144 100c26 7 22-18 42-18l19 3"/>
    <g transform="translate(201 73)">
      <path fill="#f5fcff" d="m0 6 10-6 37 7-11 7Z"/>
      <path d="m0 6 36 8v15L0 21Z" fill="#76d7ca"/>
      <path d="m36 14 11-7v15l-11 7Z" fill="#285981"/>
      <path d="m5 13 12 3" stroke="white" stroke-width="3"/>
    </g>
    <path d="M246 91q29 3 33 23" stroke="#008879" stroke-width="3" fill="none"/>
    <path d="M243 86l11 3v8l-11-3Z" fill="#fff"/>
    <g transform="translate(184 23)">
      <rect width="101" height="32" rx="16" fill="#fff" stroke="#89ccbd" stroke-width="1.2"/>
      ${marker(17,16)}
      <text x="32" y="21" fill="#00776a" stroke="none" font-size="15" font-weight="700">Online</text>
    </g>`;
}
export function booth() {
  const nodes=[[58,21],[29,49],[50,82],[78,116],[255,20],[288,52],[267,91],[241,121]];
  return `<g stroke="#2683c9" stroke-width="1.6">
    ${nodes.map(([x,y],i)=>`<path d="M${x} ${y}H${i<4?81:236}L${i<4?120:192} 70" fill="none" stroke-dasharray="4 4"/>`).join('')}
    ${nodes.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle fill="white" r="13" stroke="${i%3?'#3486bf':'#119789'}"/><g stroke="${i%3?'#156caf':'#00887b'}" fill="#cde9fa" stroke-width="1.35"><path d="m-6-3 6-3 6 3v7L0 7l-6-3Z"/><path d="m-6-3 6 3 6-3M0 0v7m-3-12 6 4" fill="none"/></g></g>`).join('')}
    </g>
    <path d="m85 112 81-33 72 27-72 36Z" fill="#cfe5f4" stroke="none"/>
    <path d="M98 34 178 12l44 15v76l-44-14-80 22Z" fill="#f6fdff"/>
    <path d="M178 12v77l44 14V27Z" fill="#bbdef7"/>
    <path d="m98 34 80-22 44 15v15l-44-15-80 22Z" fill="#147ccd"/>
    <path d="M178 12v15l44 15V27Z" fill="#185985"/>
    <g transform="translate(109 53) skewY(-15)" stroke="none">
      <path d="M0 0h58v37H0z" fill="#d7eefc"/>
      <circle cx="41" cy="11" r="6" fill="#2c91d0"/>
      <path d="M0 34 20 11l19 23 9-14 10 9v8H0Z" fill="#57bdba"/>
      <path d="M0 34 20 11l6 8-15 18H0Z" fill="#088e89"/>
    </g>
    <path d="m132 99 53-16 23 9-52 18Z" fill="white"/>
    <path d="m132 99 24 11v24l-24-11Z" fill="#185985"/>
    <path d="m156 110 52-18v24l-52 18Z" fill="#238ed3"/>
    <path d="m170 117 23-8m-23 13 14-5" stroke="white" stroke-width="2.4"/>
    <path d="m185 51 29 9m-29-2 19 6" stroke="#6198c6"/>
    ${marker(211,42)}`;
}
