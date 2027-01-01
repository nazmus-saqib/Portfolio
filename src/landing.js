import { pauseWorkflows } from './work-samples.js';
import { careerStops } from './content.js';
import { icon } from './portfolio.js';
import { renderRoleDetail, bindRoleDetail, roleDetailCopy } from './role-detail.js';

const get = s => document.querySelector(s);
const layout = get('.landing');
const sidePages = [get('#contact'), get('#projects')];
const copy = get('.landing-copy');
const map = get('#career-map');
const stage = get('#career-stage');
const select = get('#workplace');
const profile = get('.intro');
const panel = get('#career-role');
const education = get('#education');
const agency = get('#identify-workflow');
const field = get('#field-workflow');
const templates = get('#identify-templates');
const identifyControls = get('#identify-controls');
const slot = get('#workflow-slot');
const focus = get('#focus-mode');
const invite = get('.map-invite');
const pauseButton = get('[data-pause-map]');
const explore = get('[data-explore-map]');
const speak = get('[data-speak-map]');
const listen = get('#listen');
const nav = get('.company-navigation');
const moreRecent = get('#previous-stop');
const previous = get('#next-stop');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fullControls = matchMedia('(min-width: 861px)');
// Use the compact layout on landscape phones, too.
const splitScreen = matchMedia('(min-width: 720px) and (min-height: 500px), (min-width: 960px)');
let sidePage;
let landing = false, reading = false, mobileMap = false, paused = false, inView = true;
let current = -1, scene, generation = 0, voice;

function action(button, label, symbol) {
  button.setAttribute('aria-label',label);
  button.title = label;
  button.innerHTML = icon(symbol);
}
function silence() {
  if (voice) speechSynthesis.cancel();
  voice = null;
  for (const b of [speak,listen]) action(b, 'Listen to this role', 'audio');
}

function choose(index) {
  silence();
  pauseWorkflows();
  current = index;
  select.value = String(index);
  const stop = careerStops[index];
  profile.hidden = !!stop;
  education.hidden = !!stop;
  panel.hidden = !stop;
  nav.hidden = !stop;
  if (stop) {
    panel.innerHTML = renderRoleDetail(stop);
    bindRoleDetail(panel);
    get('#stop-counter').textContent = String(index + 1).padStart(2, '0') + ' / ' + String(careerStops.length).padStart(2, '0');
    moreRecent.disabled = index === careerStops.length - 1;
    previous.innerHTML = (index ? 'Previous role ' : 'Back to current role ') + icon('arrow');
  } else panel.replaceChildren();
  if (copy.hasAttribute('role')) copy.setAttribute('aria-label',stop ? 'Company story' : 'Profile, work process and education');
  slot.hidden = !!stop && !['identify','dynamic'].includes(stop.id);
  if (landing) {
    field.hidden = !!stop && stop.id !== 'dynamic';
    agency.hidden = !!stop && stop.id !== 'identify';
    const parent = stop?.id === 'identify' ? slot : identifyControls;
    if (templates.parentElement !== parent) parent.append(templates);
  }
  get('[data-walk="-1"]').disabled = index < 0;
  get('[data-walk="1"]').disabled = index === careerStops.length - 1;
  scene?.goTo(index);
  copy.scrollTop = 0;
}

function updateMotion() {
  const hidden = document.hidden || !inView || get('#tour').open || get('#detail').open || get('#email-dialog').open;
  if (hidden) silence();
  scene?.setPaused(hidden || paused || reduced.matches);
  pauseButton.hidden = reduced.matches || !scene;
  action(pauseButton, paused ? 'Resume motion' : 'Pause motion', paused ? 'play' : 'pause');
}

async function start() {
  const token = ++generation;
  map.classList.remove('fallback');
  map.setAttribute('aria-busy','true');
  pauseButton.hidden = true;
  try {
    const { createWorld } = await import('./world.js');
    if (token !== generation) return;
    const canvas = document.createElement('canvas');
    if (!canvas.getContext('webgl2', {antialias:true, alpha:true, powerPreference:'low-power'})) throw Error('No WebGL');
    scene = createWorld({container:map, canvas, stations:careerStops, homeMap:true, onSelect:choose});
    scene.setExploring(!fullControls.matches || explore.getAttribute('aria-pressed') === 'true', false);
    updateMotion();
    scene.goTo(current);
  } catch {
    if (token !== generation) return;
    scene?.dispose();
    scene = null;
    map.replaceChildren();
    map.classList.add('fallback');
    map.innerHTML = '<p>3D is unavailable. Choose a workplace below to explore each role.</p>';
  } finally {
    if (token === generation) map.removeAttribute('aria-busy');
  }
}

function display() {
  // All three sections share one canvas, its controls and the selected stop.
  const host = sidePage && splitScreen.matches && !reading ? sidePage : layout;
  const moved = stage.parentElement !== host;
  if (moved) host.prepend(stage);
  for (const page of sidePages) page.classList.toggle('with-map', page === host);
  const homeMap = landing && !reading && splitScreen.matches;
  const active = host !== layout || homeMap || (landing && mobileMap);
  layout.classList.toggle('split', landing && !reading);
  layout.classList.toggle('with-map', homeMap);
  // Allow keyboard users to scroll the project list before choosing a card.
  const projectList = get('.project-list');
  if (host.id === 'projects') projectList.tabIndex = 0;
  else projectList.removeAttribute('tabindex');
  if (homeMap) {
    copy.tabIndex = 0;
    copy.setAttribute('role','region');
    copy.setAttribute('aria-label','Profile, work process and education');
  } else {
    copy.removeAttribute('tabindex');
    copy.removeAttribute('role');
    copy.removeAttribute('aria-label');
  }
  focus.hidden = !(landing || sidePage) || !splitScreen.matches;
  invite.hidden = !landing || splitScreen.matches;
  focus.setAttribute('aria-pressed', String(reading));
  focus.title = reading ? 'Return to 3D' : 'Focus on content';
  focus.querySelector('span').textContent = focus.title;
  invite.innerHTML = active ? icon('cube')+' Close 3D journey '+icon('close') :
    '<span>'+icon('cube')+'<strong>Open my<br>3D career map</strong></span>'+icon('arrow');
  invite.setAttribute('aria-expanded', String(active && !splitScreen.matches));
  invite.setAttribute('aria-controls','career-stage');
  // Reuse the same process, selection and examples in the Identify BDA overview.
  if (landing && agency.parentElement !== slot) {
    slot.append(agency);
    field.hidden = agency.hidden = slot.hidden = false;
  } else if (!landing && agency.parentElement === slot) {
    identifyControls.append(agency,templates);
    agency.hidden = false;
  }
  if (active === !stage.hidden) {
    if (active && moved) choose(current);
    return;
  }
  stage.hidden = !active;
  if (active) {
    choose(current);
    start();
  } else {
    ++generation;
    scene?.dispose();
    scene = null;
    map.replaceChildren();
    map.removeAttribute('aria-busy');
    choose(-1);
  }
}

export function renderLanding(view, restore) {
  pauseWorkflows();
  const intro = view === 'home';
  const section = ['home','projects','contact'].indexOf(view === 'detail' ? 'projects' : view);
  get('#nav').querySelectorAll('a').forEach((a,i)=>{
    if (section === i) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  sidePage = sidePages.find(page => page.id === view);
  if ((intro || sidePage) && restore && history.state?.workplace != null) {
    current = history.state.workplace;
    if (intro && !landing) mobileMap = !splitScreen.matches && current >= 0;
  } else if (intro && !restore) {
    if (landing) choose(-1);
    else current = -1;
  }
  if (!intro) mobileMap = false;
  landing = intro;
  display();
}

focus.onclick = () => {
  // Keep the current project in view when switching between the two layouts.
  const list = get('.project-list');
  const anchor = sidePage?.id === 'projects' && [...list.querySelectorAll('.feature')].find(el =>
    el.getBoundingClientRect().bottom > Math.max(0, list.getBoundingClientRect().top));
  const scrolled = reading ? scrollY : list.scrollTop;
  reading = !reading;
  display();
  if (anchor && scrolled > 0) anchor.scrollIntoView({block:'start'});
};
invite.onclick = () => { mobileMap = !mobileMap; display(); };
splitScreen.addEventListener('change',()=>{
  reading=false;
  mobileMap=false;
  display();
});
fullControls.addEventListener('change',()=>{
  scene?.setExploring(!fullControls.matches || explore.getAttribute('aria-pressed') === 'true',false);
});
get('[data-latest]').onclick = () => choose(careerStops.length-1);
explore.onclick = () => {
  const enabled = explore.getAttribute('aria-pressed') !== 'true';
  explore.setAttribute('aria-pressed',String(enabled));
  scene?.setExploring(enabled);
  if (!enabled) silence();
};
select.onchange = () => choose(Number(select.value));
for (const button of stage.querySelectorAll('[data-walk]')) {
  button.onclick = () => choose(current + Number(button.dataset.walk));
}
pauseButton.onclick = () => { paused=!paused; updateMotion(); };
function moveRole(index) {
  choose(index);
  if (!splitScreen.matches) panel.scrollIntoView({block:'start'});
  if (moreRecent.disabled && document.activeElement === document.body) previous.focus({preventScroll:true});
}
moreRecent.onclick = () => moveRole(current+1);
previous.onclick = () => moveRole(current===0 ? careerStops.length-1 : current-1);
speak.hidden = listen.hidden = !('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window);
speak.onclick = listen.onclick = () => {
  if (voice) return silence();
  const stop = roleDetailCopy(careerStops[current]);
  const utterance = new SpeechSynthesisUtterance(stop ? [stop.company, stop.role, stop.period, stop.story].join('. ') :
    [...profile.querySelectorAll('h1,p')].map(n=>n.innerText).join('. '));
  voice = utterance;
  utterance.lang = 'en-CA';
  utterance.onend = utterance.onerror = () => { if (voice === utterance) silence(); };
  for (const b of [speak,listen]) action(b,'Stop narration','close');
  speechSynthesis.speak(utterance);
};
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseWorkflows();
  updateMotion();
});
reduced.addEventListener('change', updateMotion);
new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; updateMotion(); }).observe(stage);
const modalObserver = new MutationObserver(updateMotion);
for (const dialog of [get('#tour'), get('#detail'), get('#email-dialog')]) {
  modalObserver.observe(dialog, {attributeFilter:['open']});
}
window.addEventListener('pagehide',silence);
