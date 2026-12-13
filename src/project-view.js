// Project presentation only. Selection, focus management, and dialogs belong
// to the application shell so the entire portfolio stays in one viewport.
import { renderCoordinationCase } from './coordination-case-view.js';
import { renderProjectTools } from './project-tools.js';
import './coordination-case-view.css';
import { renderStudySection, renderStudyPictures, renderStudyPortals, renderWorkPhotos } from './case-study-sections.js';
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));

const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5"/></svg>';
const projectKind = project => project.coordinationCaseStudy?.kind || (project.id === 'identify' ? 'Role overview' : 'Project case study');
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
    <h3 id="field-overview-heading">${escapeHtml(workflow.title)}</h3>
    <ul class="case-workflow-cover-steps" role="list">${workflow.steps.map(step => `<li class="case-workflow-step">
      <strong>${escapeHtml(step.action)}</strong><span>${escapeHtml(step.detail)}</span>
    </li>`).join('')}</ul>
  </section>`;
}

function cover(project, options = {}) {
  const isFieldPhoto = project.storyType === 'field-service' && Boolean(project.image);
  const photo = isFieldPhoto && project.richCaseStudy?.workPhotos?.find(picture => picture.image === project.image);
  const alt = photo?.alt || project.imageAlt || `${project.title} project preview`;
  const image = project.image
    ? `<img class="case-cover-image" src="${escapeHtml(resolveAsset(project.image, options))}" alt="${escapeHtml(alt)}" decoding="async">`
    : illustration(project);
  const credit = photo?.basis ? `<span class="case-cover-credit">${escapeHtml(photo.basis)}</span>` : '';
  return `<div class="case-cover case-cover-${escapeHtml(project.id)}${isFieldPhoto ? ' case-cover--photo' : ''}">${image}${credit}</div>`;
}

/** Compact project chooser for a scrollable panel inside the viewport shell. */
export function renderProjectCard(project, options = {}) {
  const thumbnail = project.image
    ? `<img src="${escapeHtml(resolveAsset(project.image, options))}" alt="" loading="lazy" decoding="async">`
    : illustration(project);
  return `<article class="case-card"><button class="case-open" type="button" data-project="${escapeHtml(project.id)}"><span class="case-thumb" aria-hidden="true" style="--case-accent:${escapeHtml(project.accent || '#EAF6FD')}">${thumbnail}</span><span class="case-card-copy"><span class="case-card-company">${escapeHtml(project.company)}</span><span class="case-card-kind">${escapeHtml(projectKind(project))}</span><strong>${escapeHtml(options.displayTitle ?? project.title)}</strong><span class="case-card-summary">${escapeHtml(project.summary)}</span><span class="case-card-context">${escapeHtml(project.collaboration)}</span></span><span class="case-card-arrow">${arrow}</span></button></article>`;
}

const paragraphs = value => (Array.isArray(value) ? value : value ? [value] : [])
  .map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('');

function renderFieldWork(study, sectionId, assetUrl) {
  const scope = study.productDetails;
  const sections = [
    ['process', 'Work photos', renderWorkPhotos(study.workPhotos, assetUrl)],
    ['productDetails', 'Scope of work', scope?.areas?.length ? `<div class="case-field-notes">${scope.areas.map(area => `<div class="case-study-prose"><h4>${escapeHtml(area.title)}</h4>${paragraphs(area.body)}</div>`).join('')}</div>` : ''],
    ['challenges', 'Troubleshooting', study.challenges?.length ? `<div class="case-field-notes">${study.challenges.map(item => `<div class="case-study-prose"><h4>${escapeHtml(item.title)}</h4>${paragraphs([item.detail, item.response].filter(Boolean))}</div>`).join('')}</div>` : ''],
    ['outcome', 'Result', study.outcome?.body ? `<div class="case-study-prose">${paragraphs(study.outcome.body)}</div>` : ''],
  ].filter(([, , content]) => content);

  return sections.map(([key, title, content]) => {
    const id = escapeHtml(sectionId(key));
    return `<section class="case-study-section case-field-section" id="${id}" aria-labelledby="${id}-heading">
      <h3 id="${id}-heading">${title}</h3>
      ${content}
    </section>`;
  }).join('');
}

function renderCaseStudy(project, options) {
  const study = project.richCaseStudy;
  const isFieldService = project.storyType === 'field-service';
  const studyOptions = { projectId: project.id, assetUrl: path => resolveAsset(path, options) };
  const sectionId = suffix => `case-${project.id}-${suffix}`;
  const facts = study.facts?.length ? study.facts : [
    { label: 'Context', value: isAcademic(project) ? 'Academic project' : 'Earlier digital work' },
    { label: 'My contribution', value: project.role },
  ];
  const showcase = study.showcase?.length ? study.showcase : (project.gallery || []).map(image => ({
    image: image.src, alt: image.alt, caption: image.alt,
  }));
  const showcasePortals = study.showcasePortals?.filter(portal => portal?.pictures?.some(picture => picture?.image)) || [];
  const prototypeLink = renderProjectLink(study.prototypeLink);
  const websiteLink = renderProjectLink(study.websiteLink, 'Current public storefront', 'Visit the public storefront');
  const hasShowcase = showcasePortals.length || showcase.length || Boolean(prototypeLink);
  const showcaseTitle = study.sectionTitles?.showcase || 'Prototype screens';
  const showcaseLink = hasShowcase && { id: 'showcase', label: study.navigationLabels?.showcase || 'Explore the prototype screens' };
  const processLink = study.process?.length && { id: 'process', label: study.navigationLabels?.process || 'Design thinking' };
  const metadata = `${isFieldService ? '' : renderProjectTools(project)}
    <dl class="case-study-facts">${facts.map(fact => `<div><dt>${escapeHtml(fact.label)}</dt><dd>${escapeHtml(fact.value)}</dd></div>`).join('')}</dl>`;
  const navigation = (isFieldService ? [
    study.workPhotos?.length && { id: 'process', label: 'Work photos' },
    study.productDetails?.areas?.length && { id: 'productDetails', label: 'Scope of work' },
    study.challenges?.length && { id: 'challenges', label: 'Troubleshooting' },
    study.outcome?.body && { id: 'outcome', label: 'Result' },
  ] : [
    study.personas?.length && { id: 'personas', label: 'Personas' },
    processLink,
    study.challenges?.length && (study.navigationLabels?.challenges || study.challenges.some(item => item.pictures?.length)) && { id: 'challenges', label: study.navigationLabels?.challenges || 'Design solutions' },
    study.registrationJourneys && { id: 'registrationJourneys', label: 'Registration journeys' },
    study.sketches && { id: 'sketches', label: 'Sketches' },
    showcaseLink,
    study.evaluation?.type === 'documented' && { id: 'evaluation', label: 'Testing and learnings' },
    study.requirements?.length && { id: 'requirements', label: study.navigationLabels?.requirements || 'Requirements and evidence' },
    study.productDetails && study.navigationLabels?.productDetails && { id: 'productDetails', label: study.navigationLabels.productDetails },
  ]).filter(Boolean);
  const contribution = typeof study.contribution === 'string'
    ? { paragraphs: [study.contribution] } : study.contribution;
  const evidence = isFieldService ? '' : ['needs','requirements','research','sitemap','planningArtifacts','wireframe','evaluation','competitive','productDetails']
    .map(key => renderStudySection(study, key, studyOptions)).join('');

  const showcaseMarkup = hasShowcase ? `<section class="case-study-section case-study-showcase" id="${escapeHtml(sectionId('showcase'))}" aria-labelledby="${escapeHtml(sectionId('showcase-heading'))}">
      <p class="case-study-label">${escapeHtml(study.sectionLabels?.showcase || 'The prototype')}</p>
      <h3 id="${escapeHtml(sectionId('showcase-heading'))}">${escapeHtml(showcaseTitle)}</h3>
      ${study.showcaseNote ? `<div class="case-study-prose case-showcase-note">${paragraphs(study.showcaseNote)}</div>` : ''}
      ${prototypeLink}<div class="project-gallery">${showcasePortals.length ? renderStudyPortals(showcasePortals, studyOptions.assetUrl, project.id) : renderStudyPictures(showcase, studyOptions.assetUrl, 'Prototype screens')}</div>
    </section>` : '';

  return `<article class="case-detail case-study-detail${isFieldService ? ' case-study-detail--field-service' : ''}">${cover(project, options)}
    <header class="case-study-intro"${isFieldService ? ` id="${escapeHtml(sectionId('brief'))}"` : ''}>
      <div class="case-study-topline"><p class="case-eyebrow">${escapeHtml(project.company)}${isFieldService ? '' : ` / ${escapeHtml(project.collaboration)}`}</p>${project.year ? `<span class="case-study-year">${escapeHtml(project.year)}</span>` : ''}</div>
      ${isFieldService ? '' : '<p class="case-study-label">Project case study</p>'}
      <h2 id="dialog-title">${escapeHtml(project.title)}</h2>
      ${(!isFieldService || study.lead) ? `<div class="case-study-lead">${paragraphs(study.lead || project.summary)}</div>` : ''}
      ${isFieldService ? renderWorkflowCover(study.workflowCover) : ''}
      ${metadata}
      ${websiteLink}
      ${navigation.length ? `<nav class="case-study-navigation" aria-label="${escapeHtml(project.title)} case study">${navigation.map(item => `<a data-case-nav href="#${escapeHtml(sectionId(item.id))}"><span>${escapeHtml(item.label)}</span><span aria-hidden="true">↓</span></a>`).join('')}</nav>` : ''}
    </header>
    <div class="case-body case-study-body">
      ${isFieldService ? renderFieldWork(study, sectionId, studyOptions.assetUrl) : `
      <section class="case-study-section case-study-brief" id="${escapeHtml(sectionId('brief'))}" aria-labelledby="${escapeHtml(sectionId('brief-heading'))}">
        <p class="case-study-label">The brief</p><h3 id="${escapeHtml(sectionId('brief-heading'))}">${escapeHtml(study.context?.heading || 'What we needed to solve')}</h3>
        <div class="case-study-prose">${paragraphs(study.context?.body)}</div>
        ${contribution?.items?.length ? `<div class="case-brief-contribution"><h4>My contribution</h4><ul class="case-contribution-list">${contribution.items.map(item=>`<li>${escapeHtml(item)}</li>`).join('')}</ul></div>` : ''}
      </section>
      ${renderStudySection(study, 'personas', studyOptions)}
      ${renderStudySection(study, 'process', studyOptions)}
      ${renderStudySection(study, 'challenges', studyOptions)}
      ${renderStudySection(study, 'registrationJourneys', studyOptions)}
      ${renderStudySection(study, 'sketches', studyOptions)}
      ${renderStudySection(study, 'inspiration', studyOptions)}
      ${study.storyboard?.length ? `<section class="case-study-section" id="${escapeHtml(sectionId('storyboard'))}" aria-labelledby="${escapeHtml(sectionId('storyboard-heading'))}"><div class="case-study-section-heading"><span class="case-study-section-number" aria-hidden="true">01</span><div><p class="case-study-label">Prototype walkthrough</p><h3 id="${escapeHtml(sectionId('storyboard-heading'))}">How the prototype connected the tasks</h3></div></div><div class="case-study-prose case-storyboard-note">${paragraphs(study.storyboardIntro || 'Follow the tasks through the prototype.')}</div><ol class="case-storyboard">${study.storyboard.map((step, index) => `<li><span class="case-story-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>${step.actor ? `<p class="case-story-actor">${escapeHtml(step.actor)}</p>` : ''}<h4>${escapeHtml(step.title)}</h4><p class="case-story-description">${escapeHtml(step.description)}</p></li>`).join('')}</ol></section>` : ''}
      ${showcaseMarkup}
      ${evidence ? `<div class="case-study-evidence"><p class="case-evidence-intro">${escapeHtml(study.evidenceIntro || 'Research and design notes')}</p>${evidence}</div>` : ''}
      ${study.outcome ? `<section class="case-study-section case-study-outcome" id="${escapeHtml(sectionId('outcome'))}" aria-labelledby="${escapeHtml(sectionId('outcome-heading'))}"><p class="case-study-label">The result</p><h3 id="${escapeHtml(sectionId('outcome-heading'))}">${escapeHtml(study.outcome.heading || 'What came out of the work')}</h3><div class="case-study-prose">${paragraphs(study.outcome.body)}</div></section>` : ''}
      ${study.reflection ? `<section class="case-study-section case-study-reflection"><span class="case-reflection-symbol" aria-hidden="true">↗</span><div><p class="case-study-label">What I learned</p><div class="case-study-prose">${paragraphs(study.reflection)}</div></div></section>` : ''}`}
      ${project.confidential ? '<p class="case-confidential">Internal product details stay confidential.</p>' : ''}
      <button class="case-contact" type="button" data-contact>Let’s talk about the work ${arrow}</button>
    </div>
  </article>`;
}

/** Case-study markup; the shell supplies the accessible dialog and close button. */
function renderWorkingControls(project) {
  const controls = project.workingControls;
  if (!controls?.items?.length) return '';
  return `<section class="case-section" data-working-controls><h3>${escapeHtml(controls.heading)}</h3><p>${escapeHtml(controls.note)}</p><ul>${controls.items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></section>`;
}

export function renderProjectDetail(project, options = {}) {
  if (project.coordinationCaseStudy) return renderCoordinationCase(project, { ...options, coverHtml: cover(project, options) });
  if (project.richCaseStudy) return renderCaseStudy(project, options);
  const context = project.id === 'identify' ? 'Current role' : isAcademic(project) ? 'Academic project' : 'Earlier digital work';
  return `<article class="case-detail">${cover(project, options)}<div class="case-body"><p class="case-eyebrow">${escapeHtml(project.company)} / ${escapeHtml(project.collaboration)}</p><p class="case-study-label">${escapeHtml(projectKind(project))}</p><h2 id="dialog-title">${escapeHtml(project.title)}</h2><p class="case-summary">${escapeHtml(project.summary)}</p>${renderProjectTools(project)}<dl class="case-facts"><div><dt>Context</dt><dd>${context}</dd></div><div><dt>My contribution</dt><dd>${escapeHtml(project.role)}</dd></div></dl><section class="case-section"><h3>The challenge</h3><p>${escapeHtml(project.challenge)}</p></section><section class="case-section"><h3>What I did</h3><ul>${project.approach.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></section>${renderWorkingControls(project)}<section class="case-section"><h3>The result</h3><p>${escapeHtml(project.outcome)}</p></section>${project.gallery?.length ? `<section class="case-prototype"><h3>Prototype screens</h3><div class="case-gallery project-gallery">${project.gallery.map(image => `<figure><img src="${escapeHtml(resolveAsset(image.src, options))}" alt="${escapeHtml(image.alt)}" loading="lazy" decoding="async"><figcaption>${escapeHtml(image.alt)}</figcaption></figure>`).join('')}</div></section>` : ''}${project.confidential ? '<p class="case-confidential">Internal product details stay confidential.</p>' : ''}<button class="case-contact" type="button" data-contact>Let’s talk about the work ${arrow}</button></div></article>`;
}
