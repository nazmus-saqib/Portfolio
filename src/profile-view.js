import { ongoingLearning } from './content.js';

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

const iconPaths = {
  about: '<circle cx="12" cy="8" r="4"/><path d="M4 22v-2a8 8 0 0 1 16 0v2"/>',
  story: '<path d="M12 5c-3-3-7-3-10-2v17c3-1 7-1 10 2 3-3 7-3 10-2V3c-3-1-7-1-10 2Zm0 0v17"/>',
  report: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 17v-4m4 4V8m4 9v-6"/>',
  files: '<path d="M3 7h7l2 2h9v11H3V7Zm0 0V4h8l2 2h8v3"/>',
  design: '<path d="M4 17v3h3L20 7l-3-3L4 17Zm11-11 3 3M4 12V4h8m8 8v8h-8"/>',
  work: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12c5 4 13 4 18 0m-11 1h4v4h-4z"/>',
  skills: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  learning: '<path d="m2 8 10-5 10 5-10 5L2 8Zm4 2v7c4 4 8 4 12 0v-7m4-2v9"/>',
  plan: '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 2v4m8-4v4M8 10h8m-8 4h8m-8 4h4"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m2-16a3 3 0 0 1 0 6m1 4a5 5 0 0 1 3 4v2"/>',
  delivery: '<path d="m3 7 9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7M12 11v10m-5-16 9 4"/>',
  vendor: '<path d="m3 12 5-7h8l5 7-9 9-9-9Zm0 0h18M8 5l4 16 4-16"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.work}</svg>`;
const tabs = [
  { label: 'Profile', icon: 'about' },
  { label: 'How I got here', icon: 'story' },
];

export function renderCoordinationMetrics() {
  return `<div class="profile-stat-grid" aria-label="Current coordination experience">
    <div class="profile-stat"><span class="profile-stat-icon">${icon('plan')}</span><strong>25+</strong><span>Clients supported</span></div>
    <div class="profile-stat"><span class="profile-stat-icon">${icon('people')}</span><strong>20+</strong><span>External vendors</span></div>
  </div>`;
}

const skillIcons = ['plan', 'vendor', 'people', 'report'];
const toolIcons = ['plan', 'report', 'files', 'design'];

function renderEducation(education) {
  if (!education.length) return '';
  return `<section id="profile-education" class="profile-education-section profile-section" aria-labelledby="profile-education-title">
    <h2 id="profile-education-title" class="profile-section-title">Education</h2>
    <ul class="profile-education">${education.map(item => `<li class="profile-education-card">
      <span class="profile-education-icon">${icon('learning')}</span>
      <div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.school)}</p>
        <p class="profile-qualification">${escapeHtml(item.qualification)}${item.year ? ` · ${escapeHtml(item.year)}` : ''}</p>
        ${(item.projects || []).map(project => `<button type="button" class="button button-secondary" data-project="${escapeHtml(project.id)}">${escapeHtml(project.title)} case study</button>`).join('')}
      </div>
    </li>`).join('')}</ul>
  </section>`;
}

function renderSkills(skills) {
  if (!skills.length) return '';
  return `<section id="profile-skills" class="profile-skills profile-section" aria-labelledby="profile-skills-title">
    <h2 id="profile-skills-title" class="profile-section-title">Skills</h2>
    <div class="profile-skill-list">${skills.map((skill, index) => `<article class="profile-skill-card">
      <h3 class="profile-skill-heading"><span class="profile-skill-symbol">${icon(skillIcons[index])}</span><span>${escapeHtml(skill.title)}</span></h3>
      <div class="profile-skill-body">
        <p>${escapeHtml(skill.description)}</p>
        <ul class="profile-skill-tags">${skill.items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      </div>
    </article>`).join('')}</div>
  </section>`;
}

function renderTools(professionalTools) {
  if (!professionalTools.length) return '';
  return `<section id="profile-tools" class="profile-tools profile-section" aria-labelledby="profile-tools-title">
    <h2 id="profile-tools-title" class="profile-section-title" tabindex="-1">Tools &amp; methods</h2>
    <div class="profile-tools-groups">${professionalTools.map((group, index) => `<article>
      <h3><span class="profile-skill-symbol">${icon(toolIcons[index])}</span><span>${escapeHtml(group.title)}</span></h3>
      <p>${escapeHtml(group.context)}</p>
      <ul>${group.items.map(tool => `<li>${escapeHtml(tool)}</li>`).join('')}</ul>
    </article>`).join('')}</div>
  </section>`;
}

function renderLearning(teaching) {
  return `<section id="profile-learning" class="profile-learning profile-section" aria-labelledby="profile-learning-title">
    <h2 class="profile-section-title" id="profile-learning-title">Continued learning</h2>
    <div class="profile-learning-list">
      <article class="profile-learning-card profile-current-course">
        <span class="profile-education-icon">${icon('learning')}</span>
        <div><h3>${escapeHtml(ongoingLearning.title)}</h3><p>${escapeHtml(ongoingLearning.provider)} · ${escapeHtml(ongoingLearning.status)}</p></div>
      </article>
      <article class="profile-learning-card profile-ai-practice">
        <span class="profile-education-icon">${icon('skills')}</span>
        <div><h3>How I use AI</h3><p>I use Claude for research and analysis and Manus for creating presentations. I also use AI for document reviews and problem-solving. I used Codex and GitHub to build this portfolio. I check AI outputs before using them.</p></div>
      </article>
      ${teaching.description ? `<article class="profile-learning-card profile-teaching">
        <span class="profile-education-icon">${icon('learning')}</span>
        <div><h3>${escapeHtml(teaching.title || 'Knowledge sharing')}</h3><p>${escapeHtml(teaching.description)}</p></div>
      </article>` : ''}
    </div>
  </section>`;
}

export function renderProfile(
  { skills = [], education = [], teaching = {}, professionalTools = [] } = {},
  { selectedIndex = 0, assetUrl = path => path, aboutHtml = '', storyHtml = '' } = {}
) {
  const selected = Number.isInteger(selectedIndex) ? Math.max(0, Math.min(tabs.length - 1, selectedIndex)) : 0;
  return `<section class="profile-detail" aria-label="About Me &amp; My Story">
    <div class="profile-explorer" id="profile-explorer" data-profile-view="${selected}">
      <div class="profile-tabs" role="tablist" aria-label="Explore About Me">${tabs.map((tab, index) => `<button type="button" class="profile-tab" id="profile-tab-${index}" data-profile-tab="${index}" role="tab" aria-controls="profile-view-${index}" aria-selected="${index === selected}" tabindex="${index === selected ? 0 : -1}"><span class="profile-tab-icon">${icon(tab.icon)}</span><strong>${tab.label}</strong></button>`).join('')}</div>
      <section class="profile-view profile-view-about" id="profile-view-0" role="tabpanel" aria-labelledby="profile-tab-0" tabindex="0" ${selected === 0 ? '' : 'hidden'}>
        ${aboutHtml}
        ${renderEducation(education)}
        ${renderSkills(skills)}
        ${renderTools(professionalTools)}
        ${renderLearning(teaching)}
      </section>
      <section class="profile-view profile-view-story" id="profile-view-1" role="tabpanel" aria-labelledby="profile-tab-1" tabindex="0" ${selected === 1 ? '' : 'hidden'}>${storyHtml}</section>
    </div>
    <a class="button button-dark profile-download" href="${escapeHtml(assetUrl('Molla_Nazmus_Saqib_Project_Coordinator_Resume.pdf'))}" download>Download my résumé ${icon('download')}</a>
  </section>`;
}

export function activateProfileTab(container, index, { focus = false } = {}) {
  if (!container) return false;
  const buttons = [...container.querySelectorAll('[data-profile-tab]')];
  if (!Number.isInteger(index) || index < 0 || index >= buttons.length) return false;
  container.dataset.profileView = String(index);
  buttons.forEach((button, buttonIndex) => {
    const selected = buttonIndex === index;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  container.querySelectorAll(':scope > .profile-view').forEach((panel, panelIndex) => { panel.hidden = panelIndex !== index; });
  if (focus) buttons[index].focus({ preventScroll: true });
  return true;
}
