import { education, workflow } from './content.js';
import { renderEducation } from './profile-view.js';
import { renderHomeWorkflow, renderWorkflowDisclosures } from './workflow-infographic.js';

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5"/></svg>';
const evidenceIcons = {
  clients: '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 2v4m8-4v4M8 10h8m-8 4h8m-8 4h4"/>',
  suppliers: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m2-16a3 3 0 0 1 0 6m1 4a5 5 0 0 1 3 4v2"/>',
  projects: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12c5 4 13 4 18 0"/>',
  conference: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12c5 4 13 4 18 0"/>',
  value: '<path d="M3 7h18v14H3zM3 7l4-4h10l4 4M8 12h8m-4-2v8"/>',
  countries: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
};
const evidenceIcon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${evidenceIcons[name]}</svg>`;

export function renderProfessionalOverview({ aboutMe, professionalSummary, reading = false }) {
  return `<section class="professional-overview" aria-label="Quick professional overview">
    <h1 id="about-title">${esc(aboutMe.name)}</h1>
    <p class="professional-position">${esc(professionalSummary.headline)}</p>
    <p class="professional-summary">${esc(workflow.intro)}</p>
    <div id="home-workflow-slot" tabindex="-1">${renderHomeWorkflow({ reading })}</div>
    <ul class="professional-evidence" aria-label="Professional highlights">
      ${workflow.stats.map(stat => `<li data-evidence="${esc(stat.id)}"><span class="professional-evidence-icon">${evidenceIcon(stat.id)}</span><strong>${esc(stat.value).replace("–", "–<wbr>")}</strong><span>${esc(stat.label)}</span><small>${esc(stat.detail)}</small></li>`).join('')}
    </ul>
    ${renderEducation(education)}
    ${renderWorkflowDisclosures()}
    <button class="professional-current" type="button" data-current-experience>Current experience at Identify BDA ${arrow}</button>
  </section>`;
}
