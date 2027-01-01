import { aliases, byId, filters, filterURL } from './library.js';
import { projectsHTML, caseHTML, email, title } from './portfolio.js';
import { identifyOverview } from './study-index.js';
import { initSamples } from './work-samples.js';
import { initOriginalStudy } from './original-studies.js';
import { openJourney } from './journey.js';
import './work-samples.css';
import './journey.css';
import { bindContact } from './contact.js';
import { renderLanding } from './landing.js';
import './landing.css';

const $ = selector => document.querySelector(selector);
const views = ['home','projects','experience','contact'].map(id=>document.getElementById(id));
const detail = $('#detail');
const content = $('#dialog-content');
const closeButton = $('#dialog-close');
const projects = $('#projects');
const projectList = $('.project-list');
const menu = $('#menu');
let currentCase;
let currentFilter;
let routeKey;
const staticSections = {
  'static-workflow': 'identify-workflow', 'static-workflow-title': 'identify-workflow',
  'static-learning-title': 'education', 'static-projects': 'projects',
  'static-projects-title': 'projects', 'featured-projects':'projects',
  'current-work': 'identify', 'static-current-title': 'identify',
  'static-employment-title': 'employment-history', 'static-innovibiz-title': 'innovibiz-work',
  'journey':'experience',
};
const oldFilters = {'project-operations':'delivery','field-work':'it','project-digital':'digital'};
const normal = key => String(key).trim().toLowerCase().replace(/[ _]+/g, '-');
const legacyWork = new Set(['work', 'work-process', 'how-i-work']);

function readRoute() {
  const url = new URL(location.href);
  const query = url.searchParams;
  const oldName = query.get('project');
  let id = aliases.get(oldName) || oldName;
  let target = url.hash.slice(1);
  if (target === 'original-study') target = 'case-top';
  else if (target.startsWith('original-')) target = target.slice(9);
  if (!id) {
    const key = target.replace(/-title$/, '');
    if (Object.hasOwn(oldFilters, key)) {
      query.set('filter',oldFilters[key]);
      target='projects';
    } else if (/^featured-(ereturn|convay|biwta|signfy)$/.test(target)) {
      id=target.slice(9);
      target='';
    } else if (/^(coordination|case)-/.test(target)) {
      id=[...byId.keys(),'identify',...aliases.keys()].find(key=>target.startsWith('case-'+key+'-') || target.startsWith('coordination-'+key+'-'));
      if (aliases.has(id)) {
        target=target.replace('-'+id+'-', '-'+aliases.get(id)+'-');
        id=aliases.get(id);
      }
    }
  }
  const legacy = [...query].some(([key,value]) => legacyWork.has(normal(key)) ||
    (['panel','tab','view','section','project'].includes(key) && legacyWork.has(normal(value))));
  if (legacy || legacyWork.has(normal(target.replace(/^\/|\/$/g,''))) ||
      ['home-workflow-slot','home-workflow-title','identify-workflow-title'].includes(target)) {
    id='identify';
    target='identify-workflow';
  }
  if (id && !byId.has(id) && id!=='identify') id=null;
  if (oldName!==id && id) {
    target=target.replace(`-${oldName}-`,`-${id}-`);
    query.set('project',id);
  }
  if (byId.get(id)?.category==='it' && ['showcase','productDetails','challenges','outcome'].some(key=>target===`case-${id}-${key}`)) {
    target=`case-${id}-process`;
  }
  if (Object.hasOwn(staticSections,target)) target=staticSections[target];
  if (target!==url.hash.slice(1)) url.hash=target;
  if (url.href!==location.href) history.replaceState(history.state,'',url);
  const requested = filters.find(f=>f[0]===query.get('filter'))?.[0];
  // Preserve deep links to the Identify workflow and the original IT sample
  // even though neither is part of the Projects list.
  const experience = id === 'identify' || document.getElementById(target)?.closest('#experience, #identify-workflow, #identify-templates');
  const roleStudy = id === 'identify' && (target === 'case-top' || target.startsWith('case-identify-'));
  const view = byId.has(id) || roleStudy ? 'detail'
    : experience ? 'experience'
    : target === 'contact' ? 'contact'
    : requested || target === 'projects' ? 'projects'
    : 'home';
  const filter = view === 'projects' ? requested || 'featured' : undefined;
  return {id,filter,target,view};
}

function toggleMenu(open) {
  $('#nav').classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}

function focusAt(node) {
  if (!node) return;
  if (!node.matches('a,button,input,select,summary,[tabindex]')) node.tabIndex=-1;
  node.focus({preventScroll:true});
}

async function render({restore=false,initial=false}={}) {
  const {id,filter,target,view}=readRoute();
  routeKey=location.href;
  const route = routeKey;
  const item=view === 'detail' && id === 'identify' ? identifyOverview : byId.get(id);
  const previous=currentCase;
  const saved=history.state || {};
  // Leave the originating page in place under the study. A shared link has
  // no opener, so use its project category as the backdrop and exit route.
  const page=item ? saved.returnSource || 'projects' : view;
  const list=page==='projects' ? filter || saved.returnFilter || item?.category || 'featured' : null;
  if (!item && detail.open) detail.close();
  for (const section of views) section.hidden=section.id!==page;
  const active=document.getElementById(view);
  // A direct case link needs only its dialog. Mount the map when the list opens.
  renderLanding(item && !saved.returnSource ? 'detail' : page,restore || !!item);
  if (initial) $('#main').removeAttribute('data-initial');
  toggleMenu(false);
  if (list && currentFilter!==list) {
    currentFilter=list;
    projectList.innerHTML=projectsHTML(list);
  }
  currentCase=item;
  const pageTitle = item?.title || ({projects:'Projects',experience:'Experience',contact:'Contact'})[view];
  document.title = pageTitle ? `${pageTitle} | Molla Nazmus Saqib` : title;
  if (item) {
    if (item!==previous) {
      content.innerHTML=caseHTML(item);
      detail.setAttribute('aria-label',item.title);
      if (!detail.open) detail.showModal();
      content.scrollTop=0;
      focusAt(closeButton);
      const panel = content.querySelector('[data-original-study]');
      await initOriginalStudy(panel,id);
      if (route !== location.href || !panel.isConnected) return;
    }
    initSamples(content);
  } else {
    content.replaceChildren();
    initSamples(active);
  }
  const fragment=document.getElementById(target);
  const destination=fragment && active.contains(fragment)?fragment:
    (!item && id==='identify'?$('#identify'):null);
  for(let node=destination;node;node=node.parentElement) {
    if(node.matches('details')) node.open=true;
  }
  const position=()=>{
    if (routeKey!==location.href || item!==currentCase) return;
    if (item && restore && saved.caseScroll!=null) {
      content.scrollTop=saved.caseScroll;
      focusAt(content.querySelectorAll('a[href]')[saved.origin?.index] || closeButton);
    } else if (!item && restore && saved.scroll!=null) {
      scrollTo(0,saved.scroll);
      $('.landing-copy').scrollTop = saved.paneScroll ?? 0;
      projectList.scrollTop = saved.projectScroll ?? 0;
      const scope=document.getElementById(saved.origin?.view) || document;
      const trigger=scope.querySelectorAll('a[href]')[saved.origin?.index];
      focusAt(trigger?.getClientRects().length?trigger:menu);
    } else if (destination && destination!==active && destination.id!=='case-top') {
      destination.scrollIntoView({block:'start'});
      focusAt(destination.querySelector(':scope > h2, :scope > summary, :scope > div > h2')||destination);
    } else if (item) {
      content.scrollTop=0;
      focusAt(closeButton);
    } else {
      scrollTo(0,0);
      if (view === 'projects') projectList.scrollTop = 0;
      if(!initial) focusAt(active.querySelector('h1') || $('#main'));
    }
  };
  position();
  if(initial && destination) document.fonts.ready.then(position);
}

function navigate(url,trigger) {
  const filterChange = trigger?.matches('[data-filter]');
  if (url.href!==location.href) {
    // Other views can add or remove links while this one is hidden.
    const scope=trigger.closest('#main > [id], #dialog-content') || document;
    const origin={view:scope.id, index:Array.from(scope.querySelectorAll('a[href]')).indexOf(trigger)};
    const snapshot=currentCase ? {caseScroll:content.scrollTop} :
      {scroll:scrollY,paneScroll:$('.landing-copy').scrollTop,projectScroll:projectList.scrollTop,workplace:Number($('#workplace').value)};
    history.replaceState({...history.state,...snapshot,origin},'');
    const opensCase=byId.has(url.searchParams.get('project')) ||
      (url.searchParams.get('project') === 'identify' && url.hash.startsWith('#case-'));
    // Section links within a case replace only its fragment. One Back returns
    // to the previous project or to the originating list.
    if (currentCase && opensCase && url.search===location.search) {
      const {caseScroll,origin,...state}=history.state;
      history.replaceState(state,'',url);
    } else {
      const source=views.find(section=>!section.hidden)?.id;
      const depth=currentCase ? history.state.caseDepth : 0;
      const state=opensCase ? {
        returnSource:source,returnFilter:projects.hidden?undefined:currentFilter,
        workplace:Number($('#workplace').value),
        // Back can visit related cases. Close returns directly to the opener.
        caseDepth:depth==null ? undefined : depth + 1,
      } : {};
      history.pushState(state,'',url);
    }
  }
  render();
  if (filterChange) focusAt($('.filters [aria-current]'));
}

function closeStudy() {
  if (history.state?.caseDepth) {
    history.go(-history.state.caseDepth);
  } else {
    // Never go back to a different site when closing a bookmarked case.
    history.replaceState({},'',filterURL(currentFilter || 'featured'));
    render();
  }
}

closeButton.addEventListener('click',closeStudy);
detail.addEventListener('cancel',event=>{
  if (event.target!==detail) return;
  event.preventDefault();
  closeStudy();
});
detail.addEventListener('click',event=>{
  if (event.target!==detail) return;
  const rect=detail.getBoundingClientRect();
  if (event.clientX<rect.left || event.clientX>rect.right ||
      event.clientY<rect.top || event.clientY>rect.bottom) closeStudy();
});
bindContact(email);

document.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if (button===menu) {
    const open=menu.getAttribute('aria-expanded')!=='true';
    toggleMenu(open);
    if(open) $('#nav a').focus({preventScroll:true});
    return;
  }
  if (!event.target.closest('#nav')) toggleMenu(false);
  if(button?.id==='journey') return openJourney($('#tour'),button);
  const link=event.target.closest('a[href]');
  if(!link || link.target || link.hasAttribute('download') || event.defaultPrevented ||
     event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const url=new URL(link.href);
  if(url.origin!==location.origin || url.pathname!==location.pathname) return;
  event.preventDefault();
  if (link.matches('.skip')) {
    focusAt($('#main'));
    return;
  }
  navigate(url,link);
});

document.addEventListener('keydown',event=>{
  if(event.key!=='Escape' || event.defaultPrevented || $('dialog[open]')) return;
  if (menu.getAttribute('aria-expanded')==='true') { toggleMenu(false); menu.focus(); }
});

history.scrollRestoration='manual';
window.addEventListener('popstate',()=>{
  for (const open of document.querySelectorAll('dialog[open]:not(#detail)')) open.close();
  render({restore:true});
});
window.addEventListener('hashchange',()=>{
  if(routeKey!==location.href) render();
});
render({initial:true});
