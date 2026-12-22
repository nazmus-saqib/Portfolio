const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

const iconPaths = {
  plan: '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 2v4m8-4v4M8 10h8m-8 4h8m-8 4h4"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m2-16a3 3 0 0 1 0 6m1 4a5 5 0 0 1 3 4v2"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;

export function renderCoordinationMetrics() {
  return `<div class="profile-stat-grid" aria-label="Current coordination experience">
    <div class="profile-stat"><span class="profile-stat-icon">${icon('plan')}</span><strong>25+</strong><span>Clients supported</span></div>
    <div class="profile-stat"><span class="profile-stat-icon">${icon('people')}</span><strong>20+</strong><span>External vendors</span></div>
  </div>`;
}

export function renderProfile({ assetUrl = path => path, aboutHtml = '' } = {}) {
  return `<section class="profile-detail" aria-label="About Me">
    <div class="profile-view profile-view-about" id="profile-view-0">
      ${aboutHtml}
    </div>
    <a class="button button-dark profile-download" href="${escapeHtml(assetUrl('Molla_Nazmus_Saqib_Project_Coordinator_Resume.pdf'))}" download>Download my résumé ${icon('download')}</a>
  </section>`;
}
