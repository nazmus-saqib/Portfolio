import { renderProjectTools } from './project-tools.js';

export const diagonalArrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5"/></svg>';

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
    <h2 id="dialog-title" tabindex="-1">${escapeHtml(project.title)}</h2>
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

export function renderCaseFooter() {
  return `<footer class="case-footer">
    <button class="case-contact" type="button" data-contact>Let’s talk about the work ${diagonalArrow}</button>
    <button class="case-back-to-top" type="button" data-case-top aria-label="Back to top of case study" title="Back to top">
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" pathLength="120" stroke-dasharray="7.5 2.5" stroke-width="1.7"/>
        <path d="M24 32V16m-7 7 7-7 7 7" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
  </footer>`;
}
