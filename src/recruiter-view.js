const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5"/></svg>';
const evidenceIcons = {
  clients: '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 2v4m8-4v4M8 10h8m-8 4h8m-8 4h4"/>',
  suppliers: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m2-16a3 3 0 0 1 0 6m1 4a5 5 0 0 1 3 4v2"/>',
  projects: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12c5 4 13 4 18 0"/>',
  countries: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
};
const evidenceIcon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${evidenceIcons[name]}</svg>`;

export function renderProfessionalOverview({ aboutMe, professionalSummary }) {
  return `<section class="professional-overview" aria-label="Quick professional overview">
    <h1 id="about-title">${esc(aboutMe.name)}</h1>
    <p class="professional-position">${esc(professionalSummary.headline)}</p>
    <button class="professional-current" type="button" data-current-experience>Current experience at Identify BDA ${arrow}</button>
    <p class="professional-summary">${esc(professionalSummary.body)}</p>
    <ul class="professional-evidence" aria-label="Professional highlights">
      <li><span class="professional-evidence-icon">${evidenceIcon('clients')}</span><strong>25+</strong><span>Clients supported</span><small>Identify BDA</small></li>
      <li><span class="professional-evidence-icon">${evidenceIcon('suppliers')}</span><strong>20+</strong><span>Suppliers coordinated</span><small>Canada and abroad</small></li>
      <li><span class="professional-evidence-icon">${evidenceIcon('projects')}</span><strong>6–10</strong><span>Projects delivered per month</span><small>Identify BDA</small></li>
      <li><span class="professional-evidence-icon">${evidenceIcon('countries')}</span><strong>3</strong><span>Countries in my journey</span><small>Bangladesh, Malaysia and Canada</small></li>
    </ul>
    <details class="professional-quick-view"><summary><span class="profile-preview-title">My work in 30 seconds</span><span class="profile-preview-excerpt">I help move client requests from quotes and approvals through production and delivery.</span><span class="profile-preview-toggle"><span class="profile-preview-expand">Read more</span><span class="profile-preview-collapse">Show less</span><span class="profile-preview-icon" aria-hidden="true">+</span></span></summary><div>
      <ul><li><strong>Conference:</strong> I coordinated an approximately $55,000 project with eight vendors over three weeks.</li><li><strong>Client work:</strong> I’ve supported 25+ clients, including about 15 repeat clients.</li><li><strong>On site:</strong> I helped resolve an incorrect item without delaying the conference.</li></ul>
      <p><strong>Handling risks:</strong> I note what might hold up a job in Trello card descriptions and discuss options with the CEO or suppliers.</p>
      <p><strong>Tools:</strong> I follow up in Trello, compare quotes and track work in Excel, and follow up on payments in Wave.</p>
      <p><strong>Education:</strong> I studied Computer Science &amp; Engineering, Interactive Media Management, and Project Management.</p>
      <div class="professional-inline-actions"><button type="button" data-current-experience>Current experience ${arrow}</button><button type="button" data-panel="projects">View projects ${arrow}</button></div>
    </div></details>
  </section>`;
}
