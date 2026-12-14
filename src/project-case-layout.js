import { renderProjectTools } from './project-tools.js';

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));

export function renderProjectHeader(project, { context = project.collaboration, facts, sections }) {
  const eyebrow = [project.company, context].filter(Boolean).join(' / ');
  const isCoordination = Boolean(project.coordinationCaseStudy);
  const factClass = isCoordination ? 'coordination-facts' : project.richCaseStudy ? 'case-study-facts' : 'case-facts';
  const linkClass = isCoordination ? 'coordination-jumps' : 'case-study-navigation';
  const managedLink = isCoordination ? '' : ' data-case-nav';
  return `<header class="case-header">
    <p class="case-eyebrow">${escapeHtml(eyebrow)}</p>
    <h2 id="dialog-title">${escapeHtml(project.title)}</h2>
    ${renderProjectTools(project)}
    <dl class="case-fact-cards ${factClass}">${facts.map(fact => `<div><dt>${escapeHtml(fact.label)}</dt><dd>${escapeHtml(fact.value)}</dd></div>`).join('')}</dl>
    <nav class="case-section-links ${linkClass}" aria-label="Case study sections">
      ${sections.map(({ target, label }) => `<a${managedLink} href="#${escapeHtml(target)}">${escapeHtml(label)}</a>`).join('')}
    </nav>
  </header>`;
}

export function renderCaseBrief(id, { body, description, supportingContent = '', className = '' }) {
  const [first, ...remaining] = (Array.isArray(body) ? body : [body]).filter(Boolean);
  const lead = description?.trim();
  const sentence = lead && /[.!?]$/.test(lead) ? lead : lead && `${lead}.`;
  const opening = [sentence && `<strong>${escapeHtml(sentence)}</strong>`, first && escapeHtml(first)].filter(Boolean).join(' ');
  return `<section class="case-study-section case-study-brief ${className}" id="${escapeHtml(id)}" aria-labelledby="${escapeHtml(id)}-heading">
    <h3 id="${escapeHtml(id)}-heading">The brief</h3>
    <div class="case-study-prose">
      ${opening ? `<p>${opening}</p>` : ''}
      ${remaining.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}
    </div>
    ${supportingContent}
  </section>`;
}
