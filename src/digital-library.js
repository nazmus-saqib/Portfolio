// Historical work. The original case files remain the record for the long studies.
// The public presentation deliberately selects sketches and text, never raw account screens.
import { odinProject } from './projects/odin/webpages/project.js';
import { mideastFashionProject } from './projects/mideast-fashion/webpages/project.js';
import { quantiblyProject } from './projects/quantibly/webpages/project.js';
import { convayProject } from './projects/convay/webpages/project.js';
import { qareProject } from './projects/qare/webpages/project.js';
import { ereturnProject } from './projects/ereturn/webpages/project.js';
import { biwtaProject } from './projects/biwta/webpages/project.js';
import { signfyProject } from './projects/signfy/webpages/project.js';

const esc = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

const list = (items, numbered = false) => {
  const element = numbered ? 'ol' : 'ul';
  return `<${element}>${items.map(item => `<li>${esc(item)}</li>`).join('')}</${element}>`;
};
const pairs = rows => `<dl class="ux-pairs">${rows.map(([key, value]) =>
  `<div><dt>${esc(key)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>`;

function section(id, [key, title, body], level = 'h2') {
  const name = `case-${id}-${key}`;
  return `<section id="${name}" aria-labelledby="${name}-heading" tabindex="-1">
    <${level} id="${name}-heading">${esc(title)}</${level}>${body}</section>`;
}

function digitalCase(project, summary, role, chapters, fullStudy = '') {
  const { id, title, websiteLink } = project;
  const year = id === 'odin' ? '2022–2023' : project.year;
  const product = websiteLink ? `<aside class="ux-product">
    <a href="${esc(websiteLink.url)}" target="_blank" rel="noopener noreferrer">View the current ${esc(title)} ${id === 'odin' ? 'product page' : 'site'} <span aria-hidden="true">↗</span></a>
    <p>The public site may have changed since my work in ${esc(year)}.</p></aside>` : '';
  return { id, title, summary, role, body: `<div class="ux-case">
    ${chapters.map(([key, heading, copy]) => section(id, [key, heading, `<p>${esc(copy)}</p>`])).join('')}
    ${fullStudy}${product}</div>` };
}

// Each comparison keeps the text for every example in the document.
function compare(id, key, label, choices) {
  const prefix = `case-${id}-${key}`;
  return `<div class="ux-compare" data-ux-compare>
    <div class="ux-choices" role="group" aria-label="${esc(label)}">${choices.map(([option], i) =>
      `<button type="button" id="${prefix}-control-${i}" aria-pressed="${i === 0}" aria-controls="${prefix}-detail-${i}">${esc(option)}</button>`).join('')}</div>
    ${choices.map(([, body], i) =>
      `<div class="ux-answer" id="${prefix}-detail-${i}" role="region" aria-labelledby="${prefix}-control-${i}">${body}</div>`).join('')}
  </div>`;
}

function gallery(images, label) {
  return `<div class="ux-gallery" role="group" aria-label="${esc(label)}">${images.map(({image, title, alt, caption}, i) =>
    `<figure><button type="button" aria-haspopup="dialog" data-ux-open="${i}" data-ux-title="${esc(title)}" aria-label="Enlarge ${esc(title)}">
      <img width="1200" height="800" loading="lazy" decoding="async" src=".${esc(image)}" alt="${esc(alt)}">
      <span>${esc(title)} <span aria-hidden="true">⤢</span></span></button>
      <figcaption>${esc(caption)}</figcaption></figure>`).join('')}</div>`;
}

const viewer = `<dialog class="ux-viewer" aria-labelledby="ux-viewer-title">
  <div><h2 id="ux-viewer-title" aria-live="polite"></h2><button type="button" data-ux-close>Close</button></div>
  <img alt="" width="1200" height="800">
  <div><button type="button" data-ux-step="-1">Previous</button><span aria-live="polite"></span>
    <button type="button" data-ux-step="1">Next</button></div>
  <p></p>
</dialog>`;

function mapTree(nodes) {
  return `<ul>${nodes.map(({label, children}) =>
    `<li>${children?.length ? `<details><summary>${esc(label)}</summary>${mapTree(children)}</details>` : esc(label)}</li>`).join('')}</ul>`;
}

function registration(study) {
  return `<p>The original plan covered three registration routes. When phone ownership matched the taxpayer’s NID, a one-time password (OTP) verified access.</p>
    ${compare('ereturn', 'registration-journey', 'Registration route', study.registrationJourneys.routes.map(route =>
      [route.label, `<strong>${esc(route.title)}</strong>${list(route.steps.map(step => step.title + ' · ' + step.actor), true)}<p>${esc(route.outcome)}</p>`]))}`;
}

function screens(project) {
  const { id, richCaseStudy: study } = project;
  if (id === 'biwta') {
    return `<p>Reconstructed walkthroughs of the original portal prototypes. Choose a role to follow its handoffs.</p>
      ${compare(id, 'portal', 'Portal', study.showcasePortals.map(({label, steps, pictures}) =>
        [label, list(steps, true) + `<details><summary>Screen notes</summary>${pairs(pictures.map(picture => [picture.title, picture.caption]))}</details>`]))}`;
  }
  if (id === 'signfy') return `<p>I connected the five task paths in Figma. The screens simulate the proposed outputs.</p>
    <a href="${esc(study.prototypeLink.url)}" target="_blank" rel="noopener noreferrer">Open the original Figma prototype ↗</a>`;
  return `<p>Reconstructed walkthrough of the original prototype. Choose an income source to see how the relevant form changed.</p>
    ${compare(id, 'income', 'Income example', ['Salary', 'Business', 'Agriculture'].map(label => [label,
      `<div class="ux-wire"><b>Income</b><strong>✓ ${label}</strong><span>${label} income form</span><div>+ Add another</div><div>Save Draft</div><div>Continue</div></div>`
    ]))}`;
}

function sketches(project) {
  const {id, richCaseStudy: study} = project;
  if (id === 'signfy') return `<p>Reconstructed from my original annotated screens. I used the top of the screen for the conversation and kept the input controls within reach below it.</p>
    <div class="ux-sketches">${[
      ['Getting started', 'Is signing your primary way to communicate?', 'Yes', 'No'],
      ['Translate', 'Proposed signing character', 'Type text', 'Microphone'],
      ['Convert', 'Camera view', 'Record', 'Text output'],
    ].map(([name, body, left, right]) => `<div class="ux-wire"><b>${name}</b><span>${body}</span><div>${left}</div><div>${right}</div></div>`).join('')}</div>`;
  const images = study.sketches.pictures.map(picture => ({ ...picture }));
  if (id === 'ereturn') {
    images[2].caption = 'I mapped the handoff from registration to form entry and review.';
    images.push(images.shift());
  } else {
    images[2].title = 'Booking and follow-up';
    images[2].alt = 'Notebook study of ticket selection, payment and follow-up';
  }
  return `<p>Reconstructed notebook sketches with illustrative values. Select a sketch to enlarge it.</p>${gallery(images, 'Reconstructed sketches')}`;
}

function studyDetails(project) {
  const { id, richCaseStudy: s } = project;
  const capstone = id === 'signfy';
  const sections = [
    ['personas', 'User personas', `<p>${capstone ? 'I developed four personas from my research. These are summaries of the original personas.' : 'I reconstructed these fictional profiles from the tasks in the prototype.'}</p>
      ${compare(id, 'persona', 'Persona', s.personas.map(person => [person.role,
        `<strong>${esc(person.goal)}</strong>${person.story ? `<p>${esc(person.story)}</p>` : ''}${person.frictions ? list(person.frictions) : ''}`]))}`],
    ['needs', 'User stories', pairs(s.needs.stories.map(story => [story.role, story.need + '. ' + story.soThat]))],
    ['research', 'Research findings', list(s.research.findings.map(item => item.body))],
    ['process', 'Design process', compare(id, 'process', 'Design step',
      s.process.map(phase => [phase.stage, `<p>${esc(phase.activity)}</p><strong>${esc(phase.output)}</strong>`]))],
    ['challenges', 'Design decisions', pairs(s.challenges.map(item => [item.title, item.response]))],
    s.registrationJourneys && ['registrationJourneys', 'Registration journeys', registration(s)],
    ['sketches', 'Early sketches', sketches(project)],
    ['wireframe', 'Wireframes and iterations', pairs(s.wireframe.annotations
      ? s.wireframe.annotations.map(note => [note.title, note.body])
      : s.wireframe.pictures.map(note => [note.title, note.caption]))],
    ['sitemap', 'Reconstructed site map', mapTree(s.sitemap.nodes)],
    ['inspiration', 'Design references', pairs(s.inspiration.cards.map(item => [item.title, item.application]))],
    ['storyboard', 'Task sequence', pairs(s.storyboard.map(step => [step.title, step.description]))],
    ['showcase', 'Prototype walkthrough', screens(project)],
    ['requirements', 'Requirements and evidence', pairs(s.requirements.map(item => [item.need, item.response]))],
    ['planningArtifacts', 'Planning notes', capstone
      ? gallery([{ ...s.planningArtifacts.pictures[0], title: 'Reconstructed task map', alt: 'Map of the five Signfy tasks', caption: 'I traced each path through the original Figma prototype.' }], 'Task flow')
      : id === 'biwta'
        ? '<p>I used a general e-commerce payment diagram as a reference. In the vessel booking prototype, customers paid online and agents recorded payments they received. The timetable review joined the vessel authority’s request to BIWTA’s response.</p>'
        : '<p>The original income notes distinguished amounts that taxpayers entered from figures in the final summary. The registration plan connected mobile verification to the self-service route and a token to officer review.</p>'],
    s.competitive && ['competitive', 'Competitive research', `<p>These are the criteria I compared during the capstone.</p>${pairs(s.competitive.rows.map(row => [row.pattern, row.implication]))}`],
    s.evaluation && ['evaluation', capstone ? 'Five tested tasks' : 'Proposed evaluation tasks', capstone
      ? `<p>I observed acquaintances, many from the original survey, as they explored the prototype. Their feedback concerned navigation.</p>
         ${pairs(s.evaluation.tasks.map(task => [task.title, task.body + ' ' + task.criteria]))}`
      : `<p>These are suggested follow-up checks. They describe what I would ask participants to try.</p>${list(s.evaluation.tasks.map(task => task.body), true)}`],
    s.productDetails && ['productDetails', 'Proposed product plan', pairs(s.productDetails.areas.map(item => [item.title, item.body]))],
    ['reflection', 'What I learned', `<p>${esc(s.reflection)}</p>`],
  ].filter(Boolean);

  return `<details class="ux-study"><summary>Interactive UX walkthrough</summary>
    <nav aria-label="Study sections">${sections.map(([key, title]) =>
      `<a href="#case-${id}-${key}">${esc(title)}</a>`).join('')}</nav>
    ${sections.map(item => section(id, item, 'h3')).join('')}
  </details>${viewer}`;
}

export const digitalCases = [
  digitalCase(odinProject,
    'I turned warehouse requirements into order fulfilment prototypes that business and technical teams reviewed together.',
    'UX/UI Designer · iStoreiSend · 2022–2023', [
      ['brief', 'Following a warehouse order', 'ODIN was the system iStoreiSend used to manage warehouse orders. Before drawing screens, I asked the teams what they needed to do with an order and why each step mattered.'],
      ['process', 'Reviewing the workflow', 'I used Figma to show how the proposed screens would support those tasks. I walked through the prototypes with business and technical colleagues so they could compare the design with the work in the warehouse.'],
      ['outcome', 'Following up on feedback', 'I collected their comments and coordinated revisions to the interface. My work covered requirements, prototypes and design reviews.'],
    ]),
  digitalCase(mideastFashionProject,
    'I handed off storefront and admin designs, then checked the build with developers and QA.',
    'User Experience Designer · Innovibiz Inc. · Mar–Sep 2023', [
      ['brief', 'Two sides of the same store', 'Mid East Fashion needed customers to find and compare products while staff managed the store through a separate admin panel.'],
      ['challenges', 'What each person needed to see', 'For shoppers, I grouped product information with the next action. For staff, I revised the labels and feedback that showed what an action changed.'],
      ['process', 'Developer handoff', 'I walked developers through the approved layouts and described how the controls should behave during each task.'],
      ['requirements', 'Checking the build', 'With developers and quality assurance colleagues, I compared the layout, controls and interactions against the approved design. Could a shopper identify the next step? Could staff tell what had changed?'],
      ['outcome', 'Follow-through', 'When the build differed from the specifications, I reviewed the differences with the team and followed up with developers.'],
    ]),
  digitalCase(quantiblyProject,
    'I prototyped the public website for desktop and mobile and contributed to the internal web app.',
    'UX/UI Designer · iQuantile · 2021–2022', [
      ['brief', 'Two audiences', 'Quantibly needed to introduce its product to visitors and help existing users manage their organization.'],
      ['process', 'Designing the navigation', 'I translated research into personas and user stories, mapped the site and explored the layout with sketches and paper prototypes.'],
      ['outcome', 'Review and testing', 'I helped with user testing and contributed to the app design. The internal screens and project records are confidential.'],
    ]),
  digitalCase(convayProject,
    'I designed selected website, Windows and macOS screens for the team’s video-conferencing prototype.',
    'UX Designer · Synesis IT · 2020–2021', [
      ['brief', 'Joining a meeting or managing an account?', 'A meeting participant needed a fast route to a call. An administrator needed to assign permissions, rooms and licences.'],
      ['process', 'From requirements to screens', 'I reviewed the software requirements and helped map user roles and tasks. I contributed to competitive analysis, wireframes, paper prototypes and user testing.'],
      ['outcome', 'Where my screens fit', 'The team’s shared prototype connected meetings with account administration, subscriptions and billing. My contribution covered specific pages and interactions within that wider design.'],
    ]),
  digitalCase(qareProject,
    'I designed a pilot signup page and reusable interface components for a healthcare product.',
    'UX/UI Designer · iQuantile · 2021–2022', [
      ['brief', 'Introducing the pilot', 'Qare needed to explain the program to doctors, patients and pharmacies and show interested visitors how to sign up.'],
      ['process', 'Organizing the page', 'I grouped information for doctors and patients together and gave pharmacies their own section. I arranged product and team information around the signup action.'],
      ['outcome', 'Design scope', 'I created the page layout, typography, colours and supporting components in Adobe XD. My assignment ended at the pilot signup experience.'],
    ]),
  digitalCase(ereturnProject,
    'Our team demonstrated the tax return prototype to the client and delivered the design before the deadline.',
    'UX Designer · Synesis IT · 2020–2021', [
      ['brief', 'Preparing a return online', 'Bangladesh’s National Board of Revenue wanted taxpayers to prepare a complete return online while keeping the option to file another way. I met with the client to understand how registration and the paper forms worked.'],
      ['access', 'When verification failed', 'We mapped what happened when a phone number did not match the taxpayer’s national ID (NID). The person could correct the number. For people without a national ID, a separate route used a token and a handoff to a Tax Circle officer for verification.'],
      ['outcome', 'From a paper form to a usable draft', 'I helped organize the forms into five sections. Income selections determined which forms appeared. We gave taxpayers a manual Save Draft action and a way to review and print a complete return without submitting it online. I contributed to wireframes, usability testing and the client demonstration.'],
    ], studyDetails(ereturnProject)),
  digitalCase(biwtaProject,
    'I demonstrated four connected ticketing and administration prototypes to the inland water transport authority.',
    'UX Designer · Synesis IT · 2020–2021', [
      ['brief', 'A booking without a seat', 'BIWTA needed an inland water transport ticketing service for passengers, agents, vessel authorities and owners. The software requirements described the four portals, but I still needed to understand what passengers actually bought at the counter.'],
      ['visit', 'What the terminal visit changed', 'I visited a launch terminal to see how the vessels were laid out. A deck ticket covered admission without an assigned seat. I designed a passenger count for deck bookings and separate floor plans for people choosing a chair, sofa, bed or cabin.'],
      ['outcome', 'Connecting all four portals', 'I modelled direct passenger payments separately from payments recorded by agents. Vessel authorities could track a timetable request through BIWTA’s response, while owners could compare sales and disbursements. I used Adobe XD to show the client how each role completed its part of the work.'],
    ], studyDetails(biwtaProject)),
  digitalCase(signfyProject,
    'I built a mobile capstone prototype and observed people trying five usability tasks.',
    'Individual UX/UI capstone · Centennial College · Jan–Jun 2023', [
      ['brief', 'Keeping a conversation going', 'For my Interactive Media Management capstone, I explored how people who sign and people who do not could communicate during a video call. I ran a survey and interviewed about nine people. Some described stopping a call to type or switching devices to explain a sign.'],
      ['design', 'Making the controls easier to find', 'I designed separate paths in Figma for typed or spoken input and for camera input. I kept the conversation visible during calls and gave lessons their own place in the navigation.'],
      ['outcome', 'What the walkthroughs established', 'Participants tried text input, speech input, sign recording, a video call and a tutorial. I observed how people found the controls and moved between tasks. The prototype simulated translation. Building a translation engine and testing its accuracy were outside the scope of my capstone.'],
    ], studyDetails(signfyProject)),
];

export { initDigital } from './digital-controls.js';
