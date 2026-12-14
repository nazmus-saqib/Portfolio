// Project presentation only. Selection, focus management, and dialogs belong
// to the application shell so the entire portfolio stays in one viewport.
import { renderCoordinationCase } from './coordination-case-view.js';
import { renderCaseBrief, renderProjectHeader } from './project-case-layout.js';
import './coordination-case-view.css';
import { renderStudySection, renderStudyPictures, renderStudyPortals, renderWorkPhotos } from './case-study-sections.js';
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));

const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5"/></svg>';
const projectKind = project => project.coordinationCaseStudy?.kind || (project.id === 'identify' ? 'Role overview' : '');
const isAcademic = project => /academic|centennial/i.test(`${project.category} ${project.company}`);
const resolveAsset = (path, options) => (options.assetUrl || (value => value))(path);

function renderProjectLink(link, sectionLabel = 'Interactive prototype', defaultLabel = 'Open Figma prototype') {
  if (!link?.url) return '';
  let url;
  try { url = new URL(link.url); } catch { return ''; }
  if (url.protocol !== 'https:' || url.username || url.password) return '';
  return `<aside class="case-prototype-entry" aria-label="${escapeHtml(sectionLabel)}"><a class="case-prototype-launch" href="${escapeHtml(url.href)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(link.label || defaultLabel)}</span>${arrow}<span class="case-prototype-new-tab">Opens in a new tab</span></a>${link.description ? `<div class="case-prototype-description">${paragraphs(link.description)}</div>` : ''}</aside>`;
}

function illustration(project) {
  const open = '<svg class="case-illustration" viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
  if (project.id === 'multi-city-event') {
    const accessibleOpen = open.replace('aria-hidden="true"', 'role="img" aria-label="The two locations shared an approval and production process. I checked supplier readiness separately from final receipt."');
    return `${accessibleOpen}<rect class="case-illustration-backdrop" width="640" height="280" rx="12" fill="#EAF6FD"/>
      <text x="32" y="43" fill="#173A55" font-family="sans-serif" font-size="21">Two locations. Clear handoffs.</text>
      <rect x="230" y="64" width="180" height="44" rx="9" fill="#1072AE"/><text x="320" y="91" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="16">Approved instructions</text>
      <path d="M320 108v19H166v18m154-18h154v18" fill="none" stroke="#1072AE" stroke-width="2"/>
      ${[['Location A',64],['Location B',372]].map(([label,x])=>`<rect x="${x}" y="145" width="204" height="78" rx="10" fill="#FFFFFF" stroke="#D2E6F2"/><text x="${x+20}" y="174" fill="#173A55" font-family="sans-serif" font-size="18">${label}</text><text x="${x+20}" y="200" fill="#526E82" font-family="sans-serif" font-size="14">Check supplier readiness</text>`).join('')}
      <text x="32" y="254" fill="#526E82" font-family="sans-serif" font-size="13">I tracked readiness separately from final receipt.</text></svg>`;
  }
  if (project.id === 'invoice-investigation') {
    const accessibleOpen = open.replace('aria-hidden="true"', 'role="img" aria-label="I matched dates, scope and quantities against invoice details and clarified the findings with the administrator."');
    return `${accessibleOpen}<rect class="case-illustration-backdrop" width="640" height="280" rx="12" fill="#EAF6FD"/>
      <text x="32" y="43" fill="#173A55" font-family="sans-serif" font-size="21">Match each invoice to its order.</text>
      ${[['Order details',42],['Invoice details',364]].map(([label,x])=>`<rect x="${x}" y="70" width="234" height="130" rx="10" fill="#FFFFFF" stroke="#D2E6F2"/><text x="${x+18}" y="100" fill="#173A55" font-family="sans-serif" font-size="18">${label}</text>${['Date','Scope','Quantity'].map((field,i)=>`<text x="${x+18}" y="${127+i*25}" fill="#526E82" font-family="sans-serif" font-size="14">${field}</text><path d="M${x+100} ${122+i*25}h112" stroke="#D2E6F2" stroke-width="3"/>`).join('')}`).join('')}
      <path d="M285 135h70m-9-7 9 7-9 7m-52-14-9 7 9 7" fill="none" stroke="#1072AE" stroke-width="2"/>
      <rect x="164" y="220" width="312" height="38" rx="9" fill="#1072AE"/><text x="320" y="245" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="16">Clarify findings with the administrator</text></svg>`;
  }
  if (project.coordinationCaseStudy) {
    const labels = project.id === 'human-appeal-ris25-promotion' ? ['8 vendors', '3 weeks', 'Delivery'] : project.id === 'supplier-coordination' ? ['Compare', 'Approve', 'Coordinate'] : ['Assess', 'Agree', 'Follow up'];
    const title = project.id === 'human-appeal-ris25-promotion' ? 'Sourcing branded materials' : project.id === 'supplier-coordination' ? 'Turn options into an agreed plan.' : 'Keep the next step clear.';
    return `${open}<rect class="case-illustration-backdrop" width="640" height="280" rx="12" fill="#EAF6FD"/><text x="32" y="48" fill="#173A55" font-family="sans-serif" font-size="21">${title}</text><path d="M95 150H545" stroke="#1072AE" stroke-width="2" stroke-dasharray="5 6"/>${labels.map((label,index)=>`<g transform="translate(${32+index*196} 96)"><rect width="176" height="108" rx="12" fill="${index===2?'#1072AE':'#FFFFFF'}" stroke="#D2E6F2"/><text x="18" y="34" fill="${index===2?'#FFFFFF':'#1072AE'}" font-family="sans-serif" font-size="13">0${index+1}</text><text x="18" y="76" fill="${index===2?'#FFFFFF':'#173A55'}" font-family="sans-serif" font-size="18">${label}</text></g>`).join('')}<text x="32" y="250" fill="#526E82" font-family="sans-serif" font-size="12">Identify BDA · Project coordination</text></svg>`;
  }
  if (project.id === 'identify') {
    return `${open}
      <rect class="case-illustration-backdrop" width="640" height="280" rx="12" fill="#F2F9FE"/>
      <text x="30" y="39" fill="#173A55" font-family="sans-serif" font-size="21" font-weight="500">Identify BDA</text>
      <text x="610" y="36" text-anchor="end" fill="#0D6296" font-family="sans-serif" font-size="7" letter-spacing="1.3">FROM REQUEST TO DELIVERY</text>
      <path d="M100 144H540" fill="none" stroke="#E5C79E" stroke-width="1.5" stroke-dasharray="4 6"/>
      ${[['Understand', '◎', 55, 93], ['Design &amp; source', '⌕', 190, 117], ['Coordinate', '↔', 325, 93], ['Deliver', '✓', 460, 117]].map(([label, symbol, x, y], index) => `
        <rect x="${x + 5}" y="${y + 6}" width="112" height="102" rx="10" fill="#E5C79E" opacity=".3"/>
        <rect x="${x}" y="${y}" width="112" height="102" rx="10" fill="${index === 3 ? '#173A55' : '#FFFFFF'}" stroke="#D2E6F2"/>
        <text x="${x + 56}" y="${y + 42}" text-anchor="middle" fill="${index === 3 ? '#D2E6F2' : '#1072AE'}" font-family="Arial,sans-serif" font-size="28">${symbol}</text>
        <text x="${x + 56}" y="${y + 77}" text-anchor="middle" fill="${index === 3 ? '#F2F9FE' : '#173A55'}" font-family="sans-serif" font-size="10">${label}</text>`).join('')}
      <text x="30" y="251" fill="#0D6296" font-family="sans-serif" font-size="10">When needed, artwork reviews ran alongside vendor sourcing.</text>
    </svg>`;
  }
  if (project.id === 'odin') {
    const boxes = (offset, row) => [0, 1, 2, 3].map(column => `<g transform="translate(${offset + column * 42} ${row})"><rect width="31" height="29" rx="2" fill="#E5C79E"/><rect x="13" width="5" height="12" fill="#F2F9FE"/></g>`).join('');
    return `${open}
      <rect class="case-illustration-backdrop" width="640" height="280" rx="12" fill="#F2F9FE"/>
      <text x="30" y="39" fill="#173A55" font-family="sans-serif" font-size="25" font-weight="600" letter-spacing="1">ODIN</text>
      <text x="610" y="36" text-anchor="end" fill="#0D6296" font-family="sans-serif" font-size="7" letter-spacing="1.2">WAREHOUSE &amp; FULFILLMENT</text>
      ${[100, 370].map(offset => `<g><rect x="${offset}" y="75" width="179" height="140" rx="5" fill="#D2E6F2"/><path d="M${offset} 75v145m179-145v145M${offset} 117h179M${offset} 162h179M${offset} 207h179" fill="none" stroke="#173A55" stroke-width="8"/>${[83,128,173].map(row => boxes(offset+10,row)).join('')}</g>`).join('')}
      <path d="M210 236h210" fill="none" stroke="#E5C79E" stroke-width="2" stroke-dasharray="5 6"/>
      <g transform="translate(300 190) rotate(-8 20 20)"><rect width="44" height="44" rx="3" fill="#E5C79E"/><path d="M19 0v18h7V0" fill="#F2F9FE"/><path d="m12 30 19-13m-13 0h13v13" fill="none" stroke="#F2F9FE" stroke-width="2"/></g>
      <text x="30" y="260" fill="#0D6296" font-family="sans-serif" font-size="10">Where digital systems meet operational work.</text>
    </svg>`;
  }
  if (project.id === 'quantibly') {
    return `${open}
      <rect class="case-illustration-backdrop" width="640" height="280" rx="12" fill="#F2F9FE"/>
      <text x="30" y="39" fill="#0D6296" font-family="sans-serif" font-size="24">quantibly</text>
      <text x="610" y="36" text-anchor="end" fill="#526E82" font-family="sans-serif" font-size="7" letter-spacing="1.2">ORGANIZATION MANAGEMENT</text>
      <path d="M320 115v39M165 183v-29h310v29M320 154v29" fill="none" stroke="#E5C79E" stroke-width="1.5"/>
      <rect x="288" y="66" width="64" height="64" rx="15" fill="#1072AE"/>
      <text x="320" y="111" text-anchor="middle" fill="#FFFFFF" font-family="Georgia,serif" font-size="38">Q</text>
      ${[['People',105],['Projects',260],['Purpose',415]].map(([label,x])=>`<rect x="${x+4}" y="187" width="120" height="44" rx="9" fill="#F2F9FE"/><rect x="${x}" y="183" width="120" height="44" rx="9" fill="#FFFFFF" stroke="#D2E6F2"/><text x="${x+60}" y="210" text-anchor="middle" fill="#526E82" font-family="sans-serif" font-size="11">${label}</text>`).join('')}
      <text x="30" y="260" fill="#526E82" font-family="sans-serif" font-size="10">A clearer structure for the bigger picture.</text>
    </svg>`;
  }
  return `${open}<rect class="case-illustration-backdrop" width="640" height="280" rx="12" fill="#F2F9FE"/><circle cx="320" cy="141" r="76" fill="none" stroke="#D2E6F2"/><circle cx="320" cy="141" r="105" fill="none" stroke="#D2E6F2"/><text x="320" y="140" text-anchor="middle" fill="#0D6296" font-family="Georgia,serif" font-style="italic" font-size="40">${escapeHtml(project.title)}</text><text x="320" y="167" text-anchor="middle" fill="#526E82" font-family="sans-serif" font-size="10">${escapeHtml(project.richCaseStudy?.coverCaption || 'An idea worth exploring.')}</text></svg>`;
}

function renderWorkflowCover(workflow) {
  if (!workflow) return '';
  return `<section class="case-workflow-cover" aria-labelledby="field-overview-heading">
    <h4 id="field-overview-heading">${escapeHtml(workflow.title)}</h4>
    <ul class="case-workflow-cover-steps" role="list">${workflow.steps.map(step => `<li class="case-workflow-step">
      <strong>${escapeHtml(step.action)}</strong><span>${escapeHtml(step.detail)}</span>
    </li>`).join('')}</ul>
  </section>`;
}

function cover(project, options = {}) {
  const isFieldPhoto = project.storyType === 'field-service' && Boolean(project.image);
  const photo = isFieldPhoto && project.richCaseStudy?.fieldTasks
    ?.flatMap(task => task.pictures)
    .find(picture => picture.image === project.image);
  const alt = photo?.alt || project.imageAlt || `${project.title} project preview`;
  const image = project.image
    ? `<img class="case-cover-image" src="${escapeHtml(resolveAsset(project.image, options))}" alt="${escapeHtml(alt)}" decoding="async">`
    : illustration(project);
  const creditText = photo?.basis || project.imageCredit;
  const credit = creditText ? `<span class="case-cover-credit">${escapeHtml(creditText)}</span>` : '';
  return `<div class="case-cover case-cover-${escapeHtml(project.id)}${isFieldPhoto ? ' case-cover--photo' : ''}">${image}${credit}</div>`;
}

/** Compact project chooser for a scrollable panel inside the viewport shell. */
export function renderProjectCard(project, options = {}) {
  const thumbnail = project.image
    ? `<img src="${escapeHtml(resolveAsset(project.image, options))}" alt="" loading="lazy" decoding="async">`
    : illustration(project);
  const kind = projectKind(project);
  return `<article class="case-card"><button class="case-open" type="button" data-project="${escapeHtml(project.id)}"><span class="case-thumb" aria-hidden="true" style="--case-accent:${escapeHtml(project.accent || '#EAF6FD')}">${thumbnail}</span><span class="case-card-copy"><span class="case-card-company">${escapeHtml(project.company)}</span>${kind ? `<span class="case-card-kind">${escapeHtml(kind)}</span>` : ''}<strong>${escapeHtml(options.displayTitle ?? project.title)}</strong><span class="case-card-summary">${escapeHtml(project.summary)}</span><span class="case-card-context">${escapeHtml(project.collaboration)}</span></span><span class="case-card-arrow">${arrow}</span></button></article>`;
}

const paragraphs = value => (Array.isArray(value) ? value : value ? [value] : [])
  .map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('');

function renderFieldWork(tasks, sectionId, assetUrl) {
  const sections = tasks.map(task => {
    const id = escapeHtml(sectionId(`task-${task.id}`));
    return `<section class="case-study-section case-field-task" id="${id}" aria-labelledby="${id}-heading">
      <h3 id="${id}-heading">${escapeHtml(task.title)}</h3>
      <div class="case-study-prose case-field-task-work">${paragraphs(task.work)}</div>
      ${renderWorkPhotos(task.pictures, assetUrl)}
      <div class="case-study-prose case-field-task-result"><h4>Result</h4>${paragraphs(task.result)}</div>
    </section>`;
  }).join('');
  return `<div class="case-field-tasks" id="${escapeHtml(sectionId('process'))}">${sections}</div>`;
}

function renderCaseStudy(project, options, websiteLink) {
  const study = project.richCaseStudy;
  const isFieldService = project.storyType === 'field-service';
  const studyOptions = { projectId: project.id, assetUrl: path => resolveAsset(path, options) };
  const sectionId = suffix => `case-${project.id}-${suffix}`;
  const facts = [...(study.facts?.length ? study.facts : [
    { label: 'Context', value: isAcademic(project) ? 'Academic project' : 'Earlier digital work' },
    { label: 'My contribution', value: project.role },
  ])];
  if (project.year && !facts.some(({ label }) => /period|year/i.test(label))) {
    facts.push({ label: 'Period', value: project.year });
  }
  const showcase = study.showcase?.length ? study.showcase : (project.gallery || []).map(image => ({
    image: image.src, alt: image.alt, caption: image.alt,
  }));
  const showcasePortals = study.showcasePortals?.filter(portal => portal?.pictures?.some(picture => picture?.image)) || [];
  const prototypeLink = renderProjectLink(study.prototypeLink);
  const hasShowcase = showcasePortals.length || showcase.length || Boolean(prototypeLink);
  const showcaseTitle = study.sectionTitles?.showcase || 'Prototype screens';
  const showcaseLink = hasShowcase && { id: 'showcase', label: study.navigationLabels?.showcase || 'Explore the prototype screens' };
  const processLink = study.process?.length && { id: 'process', label: study.navigationLabels?.process || 'Design thinking' };
  const navigation = isFieldService ? [{ id: 'process', label: 'Field work and results' }] : [
    study.personas?.length && { id: 'personas', label: 'Personas' },
    processLink,
    study.challenges?.length && (study.navigationLabels?.challenges || study.challenges.some(item => item.pictures?.length)) && { id: 'challenges', label: study.navigationLabels?.challenges || 'Design solutions' },
    study.registrationJourneys && { id: 'registrationJourneys', label: 'Registration journeys' },
    study.sketches && { id: 'sketches', label: 'Sketches' },
    showcaseLink,
    study.requirements?.length && { id: 'requirements', label: study.navigationLabels?.requirements || 'Requirements and evidence' },
    study.evaluation?.type === 'documented' && { id: 'evaluation', label: 'User testing' },
    study.productDetails && study.navigationLabels?.productDetails && { id: 'productDetails', label: study.navigationLabels.productDetails },
    study.outcome && { id: 'outcome', label: 'The result' },
  ].filter(Boolean);
  const sections = [{ id: 'brief', label: 'The brief' }, ...navigation]
    .map(({ id, label }) => ({ target: sectionId(id), label }));
  const contribution = typeof study.contribution === 'string'
    ? { paragraphs: [study.contribution] } : study.contribution;
  const evidence = isFieldService ? '' : ['needs','requirements','research','sitemap','planningArtifacts','wireframe','evaluation','competitive','productDetails']
    .map(key => renderStudySection(study, key, studyOptions)).join('');

  const showcaseMarkup = hasShowcase ? `<section class="case-study-section case-study-showcase" id="${escapeHtml(sectionId('showcase'))}" aria-labelledby="${escapeHtml(sectionId('showcase-heading'))}">
      <h3 id="${escapeHtml(sectionId('showcase-heading'))}">${escapeHtml(showcaseTitle)}</h3>
      ${study.showcaseNote ? `<div class="case-study-prose case-showcase-note">${paragraphs(study.showcaseNote)}</div>` : ''}
      ${prototypeLink}<div class="project-gallery">${showcasePortals.length ? renderStudyPortals(showcasePortals, studyOptions.assetUrl, project.id) : renderStudyPictures(showcase, studyOptions.assetUrl, 'Prototype screens')}</div>
    </section>` : '';

  const briefContribution = contribution?.items?.length ? `<div class="case-brief-contribution">
    <h4>My contribution</h4><ul class="case-contribution-list">${contribution.items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
  </div>` : '';
  const brief = renderCaseBrief(sectionId('brief'), {
    description: study.context?.heading,
    body: study.context?.body,
    supportingContent: `${websiteLink}${isFieldService ? renderWorkflowCover(study.workflowCover) : briefContribution}`,
  });

  return `<article class="case-detail case-study-detail${isFieldService ? ' case-study-detail--field-service' : ''}">${cover(project, options)}
    <div class="case-body case-study-body">
      ${renderProjectHeader(project, { context: isFieldService ? 'Field service' : project.collaboration, facts, sections })}
      ${brief}
      ${isFieldService ? renderFieldWork(study.fieldTasks, sectionId, studyOptions.assetUrl) : `
      ${renderStudySection(study, 'personas', studyOptions)}
      ${renderStudySection(study, 'process', studyOptions)}
      ${renderStudySection(study, 'challenges', studyOptions)}
      ${renderStudySection(study, 'registrationJourneys', studyOptions)}
      ${renderStudySection(study, 'sketches', studyOptions)}
      ${renderStudySection(study, 'inspiration', studyOptions)}
      ${study.storyboard?.length ? `<section class="case-study-section" id="${escapeHtml(sectionId('storyboard'))}" aria-labelledby="${escapeHtml(sectionId('storyboard-heading'))}"><h3 id="${escapeHtml(sectionId('storyboard-heading'))}">How the prototype connected the tasks</h3><div class="case-study-prose case-storyboard-note">${paragraphs(study.storyboardIntro || 'Follow the tasks through the prototype.')}</div><ol class="case-storyboard">${study.storyboard.map((step, index) => `<li><span class="case-story-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>${step.actor ? `<p class="case-story-actor">${escapeHtml(step.actor)}</p>` : ''}<h4>${escapeHtml(step.title)}</h4><p class="case-story-description">${escapeHtml(step.description)}</p></li>`).join('')}</ol></section>` : ''}
      ${showcaseMarkup}
      ${evidence ? `<div class="case-study-evidence">${study.evidenceIntro ? `<p class="case-evidence-intro">${escapeHtml(study.evidenceIntro)}</p>` : ''}${evidence}</div>` : ''}
      ${study.outcome ? `<section class="case-study-section case-study-outcome" id="${escapeHtml(sectionId('outcome'))}" aria-labelledby="${escapeHtml(sectionId('outcome-heading'))}"><h3 id="${escapeHtml(sectionId('outcome-heading'))}">${escapeHtml(study.outcome.heading || 'What came out of the work')}</h3><div class="case-study-prose">${paragraphs(study.outcome.body)}</div></section>` : ''}
      ${study.reflection ? `<section class="case-study-section case-study-reflection" id="${escapeHtml(sectionId('reflection'))}" aria-labelledby="${escapeHtml(sectionId('reflection-heading'))}"><span class="case-reflection-symbol" aria-hidden="true">↗</span><div><h3 id="${escapeHtml(sectionId('reflection-heading'))}">What I learned</h3><div class="case-study-prose">${paragraphs(study.reflection)}</div></div></section>` : ''}`}
      ${project.confidential ? '<p class="case-confidential">Internal product details stay confidential.</p>' : ''}
      <button class="case-contact" type="button" data-contact>Let’s talk about the work ${arrow}</button>
    </div>
  </article>`;
}

/** Case-study markup; the shell supplies the accessible dialog and close button. */
function renderWorkingControls(project, id) {
  const controls = project.workingControls;
  if (!controls?.items?.length) return '';
  return `<section class="case-section" id="${escapeHtml(id)}" data-working-controls><h3>${escapeHtml(controls.heading)}</h3><p>${escapeHtml(controls.note)}</p><ul>${controls.items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></section>`;
}

export function renderProjectDetail(project, options = {}) {
  if (project.coordinationCaseStudy) return renderCoordinationCase(project, { ...options, coverHtml: cover(project, options) });
  const websiteLink = renderProjectLink(project.websiteLink, 'Live website', 'Visit the live website');
  if (project.richCaseStudy) return renderCaseStudy(project, options, websiteLink);
  const sectionId = suffix => `case-${project.id}-${suffix}`;
  const context = project.id === 'identify' ? 'Current role' : isAcademic(project) ? 'Academic project' : 'Earlier digital work';
  const facts = [
    { label: 'Context', value: context },
    { label: 'My contribution', value: project.role },
  ];
  if (project.year) facts.push({ label: 'Period', value: project.year });
  const controls = renderWorkingControls(project, sectionId('controls'));
  const gallery = project.gallery?.map(image => `<figure><img src="${escapeHtml(resolveAsset(image.src, options))}" alt="${escapeHtml(image.alt)}" loading="lazy" decoding="async"><figcaption>${escapeHtml(image.alt)}</figcaption></figure>`).join('');
  const sections = [
    { target: sectionId('brief'), label: 'The brief' },
    { target: sectionId('process'), label: 'What I did' },
    controls && { target: sectionId('controls'), label: 'Working controls' },
    { target: sectionId('outcome'), label: 'The result' },
    gallery && { target: sectionId('showcase'), label: 'Prototype screens' },
  ].filter(Boolean);

  return `<article class="case-detail">${cover(project, options)}
    <div class="case-body">
      ${renderProjectHeader(project, { facts, sections })}
      ${renderCaseBrief(sectionId('brief'), { body: project.challenge, supportingContent: websiteLink })}
      <section class="case-section" id="${escapeHtml(sectionId('process'))}">
        <h3>${escapeHtml(project.approachTitle || 'What I did')}</h3><ul>${project.approach.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      </section>
      ${controls}
      <section class="case-section" id="${escapeHtml(sectionId('outcome'))}"><h3>${escapeHtml(project.outcomeTitle || 'The result')}</h3><p>${escapeHtml(project.outcome)}</p></section>
      ${gallery ? `<section class="case-prototype" id="${escapeHtml(sectionId('showcase'))}"><h3>Prototype screens</h3><div class="case-gallery project-gallery">${gallery}</div></section>` : ''}
      ${project.confidential ? '<p class="case-confidential">Internal product details stay confidential.</p>' : ''}
      <button class="case-contact" type="button" data-contact>Let’s talk about the work ${arrow}</button>
    </div>
  </article>`;
}
