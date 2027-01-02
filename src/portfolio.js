import { byId, filters, filterURL, labelFor, network, projectURL, projects, supplier } from './library.js';
import { careerStops, education, ongoingLearning } from './content.js';
import { cardImages, cardPath } from './card-media.js';
import { cardIllustration } from './card-illustrations.js';
import { fieldWorkflowHTML, workflowHTML, readinessHTML, simulatorHTML } from './work-samples.js';

export const pdf = 'Molla_Nazmus_Saqib_Project_Coordinator_Resume.pdf';
export const email = 'saqibmollanazmus@gmail.com';
export const title = 'Molla Nazmus Saqib | Project Coordination & IT Field Support';
const icons = {
  briefcase: 'M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM2 12q10 4 20 0M12 13v3',
  cap: 'M2 9l10-5 10 5-10 5L2 9Zm4 2v6q6 5 12 0v-6m4-2v8',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  back: 'M20 12H4m6-6-6 6 6 6',
  up: 'M12 20V4m-6 6 6-6 6 6',
  external: 'M5 19 19 5M6 5h13v13',
  envelope: 'M2 5h20v14H2zm0 1 10 8L22 6',
  marker: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  doc: 'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6m-6 4h5',
  copy: 'M8 8h12v13H8zM15 5V3H3v13h2',
  menu: 'M3 7h18M3 16h18',
  down: 'M5 9l7 7 7-7',
  play: 'M8 5v14l11-7z',
  cube: 'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10',
  pause: 'M9 5v14M15 5v14',
  audio: 'M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
  close: 'M6 6l12 12M6 18 18 6',
};
export const icon = key => `<svg class="glyph" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="${icons[key]}"/></svg>`;

const wordmark = '<a class="wordmark" href="./" aria-label="Saqib, Home">saqib<span>.</span></a>';
const resumeAttrs = `href="${pdf}" target="_blank" rel="noopener"`;
const link = (id, label, append = '') => `<a href="${projectURL(id)}${append}">${label || labelFor(byId.get(id))} ${icon('arrow')}</a>`;
function projectVisual(id) {
  return cardImages[id]
    ? `<img class="project-image" width="880" height="420" loading="lazy" decoding="async" src="./${cardPath(id)}" alt="${cardImages[id]}">`
    : `<div class="art art-${id}">${cardIllustration(id)}</div>`;
}

function projectCard(item) {
  const {id,summary} = item;
  const title = labelFor(item);
  const action = 'Read Case Study';
  return `<article class="feature" data-case="${id}" data-category="${item.category}">
    ${projectVisual(id)}
    <div class="card-body">
      <h2>${title}</h2>
      <p>${summary}</p>
      <div class="card-actions">
        <a class="read" href="${projectURL(id)}" aria-label="${action} — ${title}">${action} ${icon('arrow')}</a>
      </div>
    </div>
  </article>`;
}

export function projectsHTML(filter) {
  const [current,,items]=filters.find(([key])=>key===filter) || filters[0];
  return `<h1 tabindex="-1" id="project-heading">Projects</h1>
    <nav class="filters" aria-label="Project Filters">${filters.map(([key,name,list])=>
      `<a href="${filterURL(key)}" data-filter="${key}" ${current===key?'aria-current="page"':''}>${name} <span>${list.length}</span></a>`).join('')}</nav>
    <div class="project-cards">${items.map(projectCard).join('')}</div>`;
}

function currentExperience(stop) {
  const agency=stop.id==='identify';
  const action=agency?'Operations':'IT Field Work';
  return `<article class="employer" id="${stop.id}" tabindex="-1">
    <p class="kicker">${stop.company}</p>
    <h3>${stop.role}</h3>
    <p class="period">${stop.period} · ${agency?'Full-Time':'Part-Time'}</p>
    <p>${stop.story}</p>
    <div class="row-links"><a href="${filterURL(agency?'delivery':'it')}">${action} ${icon('arrow')}</a>
    ${agency?link(supplier,'Try a Supplier Decision','#supplier-decision'):link(network,'Network Repair')}</div>
  </article>`;
}

function timeline() {
  const history = careerStops.filter(role=>role.end).reverse();
  return `<div class="timeline" id="employment-history"><h3>Earlier Experience</h3>
    ${history.map(stop=>`<article id="${stop.id}-work">
      <div><h4>${stop.company}</h4><p class="period">${stop.location} · ${stop.period}</p>
      ${stop.id==='synesis'?'':`<p class="period">${stop.employment}</p>`}</div>
      <div>${stop.id==='synesis'?'<strong>UX Designer</strong> · Nov 2020–Nov 2021<br><strong>Trainee User Experience Designer</strong> · Aug–Oct 2020':`<strong>${stop.role}</strong>`}
      <p>${stop.story}</p>
      ${stop.projectIds.length?`<div class="row-links">${stop.projectIds.map(id=>link(id)).join('')}</div>`:''}
      </div>
    </article>`).join('')}
  </div>`;
}

function credentials() {
  return `<section id="education" aria-labelledby="education-heading">
    <h2 id="education-heading" tabindex="-1">Education</h2>
    <article>
      <span class="education-icon">${icon('cap')}</span>
      <div><h3>${ongoingLearning.title}</h3><p>${ongoingLearning.provider}</p><p class="learning-status">${ongoingLearning.status}</p></div>
    </article>
    ${education.map(({year,school,qualification,title})=>`<article>
      <span class="education-icon">${icon('cap')}</span>
      <div><h3>${title}</h3><p>${school}</p><p>${qualification} · ${year}</p></div>
    </article>`).join('')}
  </section>`;
}

function experience() {
  return `<section id="experience" class="standalone" aria-labelledby="experience-heading">
    <div class="section-line">
      <h1 id="experience-heading" tabindex="-1">Current Experience</h1>
      <button id="journey" class="button" aria-haspopup="dialog">${icon('cube')} 3D Career Tour</button>
    </div>
    <div class="roles">
      <div>${currentExperience(careerStops.find(s=>s.id==='identify'))}
        <div id="identify-controls">${workflowHTML()}</div>
      </div>
      <div>${currentExperience(careerStops.find(s=>s.id==='dynamic'))}
        ${readinessHTML()}
      </div>
    </div>
    ${timeline()}
  </section>`;
}

export function header() {
  const jobLabel = 'Run a Job: 60 Seconds';
  return `<a href="#main" class="skip">Skip to Content</a>
  <header class="site-header">
    <div class="wrap">${wordmark}
    <nav id="nav" aria-label="Main"><a href="./">Home</a><a href="${filterURL('featured')}">Projects</a><a href="./#contact">Contact</a><a class="mobile-job button primary" href="${projectURL(supplier)}#supplier-decision">${jobLabel}</a></nav>
    <a class="button primary job-link" href="${projectURL(supplier)}#supplier-decision">${jobLabel}</a>
    <div class="resume-actions">
      <a class="header-resume" ${resumeAttrs} title="View Résumé">Résumé</a>
      <a href="${pdf}" download aria-label="Download Résumé" title="Download Résumé">${contactIcons.download}</a>
    </div>
    <button id="focus-mode" class="button" type="button" aria-pressed="false" title="Focus on Content" hidden>${icon('cube')}<span>Focus on Content</span></button>
    <button id="menu" aria-expanded="false" aria-controls="nav">Menu ${icon('menu')}</button></div>
  </header>`;
}

const contactIcons = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5"/></svg>',
  resume: '<svg class="contact-link-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3h8l4 4v14H6V3Zm8 0v5h4M9 12h6m-6 4h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  github: '<svg class="contact-link-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.86 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.19 0 .21.15.46.55.38A8 8 0 0 0 8 0Z"/></svg>',
  linkedin: '<svg class="contact-link-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146Zm4.943 12.248V6.169H2.542v7.225h2.401ZM3.743 5.182c.837 0 1.358-.555 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .693.521 1.248 1.327 1.248h.016Zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.432.568-.879 1.231-.879.869 0 1.216.663 1.216 1.635v3.865h2.4V9.251c0-2.22-1.184-3.252-2.762-3.252-1.273 0-1.845.7-2.165 1.193v-1.02H6.25c.03.678 0 7.225 0 7.225h2.4Z"/></svg>',
  download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
};

function contactButtons() {
  return `<div class="contact-links">
    <a class="contact-link--resume" href="${pdf}" download>${contactIcons.resume} Résumé ${contactIcons.download}</a>
    <a class="contact-link--github" href="https://github.com/nazmus-saqib" target="_blank" rel="noopener noreferrer">${contactIcons.github} GitHub ${contactIcons.arrow}</a>
    <a class="contact-link--linkedin" href="https://www.linkedin.com/in/saqibpronet/" target="_blank" rel="noopener noreferrer">${contactIcons.linkedin} LinkedIn ${contactIcons.arrow}</a>
  </div>`;
}

export function home() {
  return `<div id="home"><div class="landing">
  <aside id="career-stage" aria-label="Interactive Career Journey" hidden>
    <div class="map-heading">
      <span aria-hidden="true">S.</span>
      <p>Different Workplaces.<br>One Connected Journey.</p>
    </div>
    <div id="career-map"></div>
    <div class="map-controls">
      <button data-latest>Meet Me Today ${icon('external')}</button>
      <p>Choose a company. I’ll take you there.</p>
      <div class="travel-controls" id="travel-controls">
        <button data-speak-map title="Listen to This Role" aria-label="Listen to This Role" hidden>${icon('audio')}</button>
        <button data-walk="-1" aria-label="Previous Workplace">${icon('back')}</button>
        <select id="workplace" aria-label="Choose Workplace">
          <option value="-1">Start</option>
          ${careerStops.map((s,i)=>`<option value="${i}">${s.company}</option>`).join('')}
        </select>
        <button data-walk="1" aria-label="Next Workplace">${icon('arrow')}</button>
      </div>
      <button data-explore-map aria-pressed="false" aria-controls="travel-controls">Explore <span aria-hidden="true"></span></button>
      <button data-pause-map aria-label="Pause Motion" title="Pause Motion">${icon('pause')}</button>
    </div>
  </aside>
  <div class="landing-copy">
  <button class="map-invite" hidden>${icon('cube')} Explore the 3D Journey ${icon('arrow')}</button>
  <div id="career-role" aria-live="polite" hidden></div>
  <section class="intro" aria-labelledby="identity">
    <picture class="portrait" aria-hidden="true">
      <source media="(min-width: 961px)" srcset="./images/portrait.webp">
      <img loading="lazy" src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" alt="" width="860" height="712">
    </picture>
    <div class="identity"><strong>Molla Nazmus Saqib</strong></div>
    <h1 id="identity">Project &amp; Operations Coordinator</h1>
    <p class="specialty"><strong>Technology. Operations. Delivery.</strong></p>
    <p class="lede">I coordinate projects from initial requirements through delivery, working with clients, suppliers and cross-functional teams to manage schedules, costs, approvals and changing priorities. Alongside my coordination role, I provide hands-on IT field support, installing equipment and troubleshooting network and hardware issues.</p>
    <p class="lede">My background in computer science, UX design and project management shapes how I work. I consider the people involved, the technical requirements and the business impact when making decisions and solving problems.</p>
  </section>
  <div id="workflow-slot"><h2>Work Process</h2>${fieldWorkflowHTML()}</div>
  ${credentials()}
  </div>
  <nav class="company-navigation" aria-label="Career Stops" hidden>
    <span class="career-start">${icon('briefcase')} Work Experience</span>
    <button id="previous-stop" hidden>${icon('back')}<span></span></button>
    <span id="stop-counter" aria-live="polite"></span>
    <button id="next-stop"><span>Job Role</span>${icon('arrow')}</button>
    <button id="listen" aria-label="Listen to This Role">${icon('audio')}</button>
  </nav>
  </div></div>
  <section id="projects" class="standalone" aria-labelledby="project-heading">
    <div class="project-list" role="region" aria-labelledby="project-heading"></div>
    <noscript><h1 id="project-heading">Projects</h1>${projects.map(p=>`<details><summary>${p.title}</summary><p>${p.summary} ${p.role}</p></details>`).join('')}</noscript>
  </section>
  ${experience()}
  <section id="contact" class="standalone" aria-labelledby="contact-heading">
    <div class="contact-panel">
      <h1 id="contact-heading" tabindex="-1">Let’s <em>Talk.</em></h1>
      <p>Have a question about my work or a project you’d like to discuss? I’d be glad to hear from you.</p>
      <a class="button primary" href="mailto:${email}" data-email-compose>Start a Conversation ${contactIcons.arrow}</a>
      <a class="contact-email" href="mailto:${email}" data-email-compose>${email}</a>
      <button type="button" class="copy-email" data-copy>Copy Email Address</button>
      <span role="status" id="copy-status"></span>
      ${contactButtons()}
      <dialog class="email-dialog" id="email-dialog" aria-labelledby="email-title" aria-describedby="email-description">
        <button type="button" id="email-close" aria-label="Close Email Options" autofocus>${icon('close')}</button>
        <p class="eyebrow">Let’s Connect</p>
        <h2 id="email-title">Send an Email</h2>
        <p id="email-description">Choose your email service, or copy my address.</p>
        <div class="email-providers">
          <a class="button primary" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=${encodeURIComponent(email)}" target="_blank" rel="noopener noreferrer">Open Gmail ${contactIcons.arrow}</a>
          <a class="button" href="https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(email)}" target="_blank" rel="noopener noreferrer">Open Outlook ${contactIcons.arrow}</a>
        </div>
        <a class="email-app-link" href="mailto:${email}">Use Email App ${contactIcons.arrow}</a>
        <div class="email-copy">
          <p id="email-address" tabindex="-1">${email}</p>
          <button type="button" class="copy-email">Copy Email Address</button>
        </div>
        <p id="email-status" role="status"></p>
      </dialog>
    </div>
  </section>`;
}

export function caseHTML(item) {
  return `<div class="original-study" id="case-top" data-original-study aria-busy="true">Loading case study…</div>
    ${item.id===supplier?simulatorHTML():''}`;
}
