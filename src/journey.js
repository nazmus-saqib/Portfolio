import { careerStops } from './content.js';
import { renderRoleDetail, bindRoleDetail, roleDetailCopy } from './role-detail.js';

const stops = [...careerStops].reverse();
const overview = {
  company: 'Molla Nazmus Saqib', role: 'Project & Operations Coordinator',
  story: 'Choose an employer to visit a workplace. Use the arrow keys on the map to move along the road.',
};
const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

export async function openJourney(dialog,trigger) {
  if(dialog.open) return;
  let index=0, paused=reduced.matches, world, speech;
  const events=new AbortController();
  const scope={signal:events.signal};
  const get=selector=>dialog.querySelector(selector);
  dialog.innerHTML=`<header>
    <h2 id="tour-title">My 3D journey</h2>
    <button class="button" autofocus data-done>Back to experience <span aria-hidden="true">×</span></button>
  </header>
  <div class="tour-layout"><div class="map">
    <div class="scene"><div id="world"></div><p role="status">Loading the career map…</p></div>
    <div class="map-actions" hidden>
      <button class="button" data-move="left">← Move back</button>
      <button class="button" data-move="right">Move forward →</button>
      <button class="button" data-pause>Pause motion</button>
    </div>
  </div>
  <section class="tour-copy">
    <label for="company-select">Workplace</label>
    <select id="company-select">${stops.map((s,i)=>`<option value="${i}">${s.company}</option>`).join('')}<option value="-1">About Me</option></select>
    <div class="tour-description" aria-live="polite"></div>
    <div class="tour-nav"><button class="button" data-older>← Earlier</button><button class="button" data-newer>More recent →</button></div>
    <button class="button" data-listen ${canSpeak?'':'hidden'}>Listen to this role</button>
  </section></div>`;
  const select=get('select');
  const listen=get('[data-listen]');
  const pause=get('[data-pause]');
  function stopSpeech(){
    if(speech) speechSynthesis.cancel();
    speech=null;
    listen.textContent='Listen to this role';
  }
  function show(i) {
    stopSpeech();
    index=i;
    select.value=String(i);
    const description = get('.tour-description');
    description.innerHTML = stops[i] ? renderRoleDetail(stops[i]) :
      `<h3>${overview.company}</h3><strong>${overview.role}</strong><p>${overview.story}</p>`;
    bindRoleDetail(description);
    description.scrollTop = 0;
    get('[data-older]').disabled=i===stops.length-1;
    get('[data-newer]').disabled=i<=0;
    world?.goTo(i<0?-1:stops.length-1-i);
  }
  function motion() {
    if(document.hidden) stopSpeech();
    world?.setPaused(paused||document.hidden||reduced.matches);
    pause.hidden=reduced.matches;
    pause.textContent=paused?'Resume motion':'Pause motion';
  }
  function clean() {
    stopSpeech();
    events.abort();
    world?.dispose();
    dialog.replaceChildren();
    if(!trigger.closest('[hidden]')) trigger.focus({preventScroll:true});
  }
  dialog.addEventListener('close',clean,{once:true});
  dialog.addEventListener('click',event=>{
    if (event.target.closest('a[href]') && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      dialog.close();
      return;
    }
    const button=event.target.closest('button');
    if(event.target===dialog||button?.hasAttribute('data-done')) return dialog.close();
    if(!button) return;
    if(button.hasAttribute('data-older')) show(index+1);
    if(button.hasAttribute('data-newer')) show(index-1);
    if(button.dataset.move) world?.move(button.dataset.move);
    if(button===pause) {paused=!paused;motion()}
    if(button===listen && canSpeak){
      if(speech) return stopSpeech();
      const stop = roleDetailCopy(stops[index]) || overview;
      const utterance=new SpeechSynthesisUtterance([stop.company,stop.role,stop.period,stop.story].filter(Boolean).join('. '));
      utterance.lang='en-CA';
      utterance.onend=utterance.onerror=()=>{ if (speech===utterance) stopSpeech() };
      speech=utterance;
      listen.textContent='Stop narration';
      speechSynthesis.speak(utterance);
    }
  },scope);
  select.addEventListener('change',()=>show(Number(select.value)),scope);
  document.addEventListener('visibilitychange',motion,scope);
  reduced.addEventListener('change',motion,scope);
  window.addEventListener('pagehide',()=>dialog.close(),scope);
  dialog.showModal();
  show(0);
  try {
    if(!document.createElement('canvas').getContext('webgl2')) throw new Error('WebGL unavailable');
    const {createWorld}=await import('./world.js');
    if(!dialog.open || events.signal.aborted) return;
    world=createWorld({
      container:get('#world'), stations:careerStops, reducedMotion:reduced.matches,
      onSelect:i=>show(i===-1?-1:stops.length-1-i),
    });
    get('.scene p').hidden=true;
    get('.map-actions').hidden=false;
    world.setExploring(true);
    motion();
    show(index);
    get('[data-done]').focus({preventScroll:true});
  } catch {
    if(events.signal.aborted) return;
    get('.scene').classList.add('text-only');
    get('.scene p').textContent='The 3D map is unavailable. Choose any workplace to explore the same seven roles in text.';
  }
}
