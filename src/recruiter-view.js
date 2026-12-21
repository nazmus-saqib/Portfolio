const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5"/></svg>';
const evidenceIcons = {
  clients: '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 2v4m8-4v4M8 10h8m-8 4h8m-8 4h4"/>',
  suppliers: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m2-16a3 3 0 0 1 0 6m1 4a5 5 0 0 1 3 4v2"/>',
  projects: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12c5 4 13 4 18 0"/>',
  countries: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
};
const evidenceIcon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${evidenceIcons[name]}</svg>`;

const workflowPhases = [
  {
    icon: '<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h5"/>',
    title: 'Clarify & quote',
    stages: ['Hold / Quoted'],
    description: 'Confirm specifications and event deadlines, then quote product, rush, design and delivery options.',
  },
  {
    icon: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M8 12l3 3 5-5"/>',
    title: 'Plan & approve',
    stages: ['Order Processing'],
    description: 'Negotiate costs and timelines, coordinate client design approvals and plan delivery.',
  },
  {
    icon: '<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10M7.5 5l9 4"/>',
    title: 'Produce & deliver',
    stages: ['Production', 'Finishing', 'Ready for delivery/Pick up'],
    description: 'Select the vendor, track progress and send pickup instructions or delivery updates.',
  },
  {
    icon: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h3m2 2 2 2 4-4"/>',
    title: 'Hand off & follow up',
    stages: ['Invoicing', 'Accounts Payable'],
    description: 'Keep order records ready for accounts, verify supplier invoices and follow up on client payments.',
  },
];

const workflowIcon = icon => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>`;
const professionalWorkflow = () => `<ol class="professional-workflow" aria-label="Seven Trello stages from quote to payment">
  ${workflowPhases.map(phase => `<li>
    <span class="professional-workflow-icon">${workflowIcon(phase.icon)}</span>
    <div class="professional-workflow-step">
      <h3>${esc(phase.title)}</h3>
      <ul class="professional-workflow-stages" aria-label="Trello lists">${phase.stages.map(stage => `<li>${esc(stage)}</li>`).join('')}</ul>
      <p>${esc(phase.description)}</p>
    </div>
  </li>`).join('')}
</ol>`;

const professionalRiskControls = () => `<section class="professional-risk-controls" aria-labelledby="professional-risk-title">
  <h3 id="professional-risk-title">How I manage risk</h3>
  <dl>
    <div><dt><span class="professional-risk-label missing">Missing info</span></dt><dd>Accounts wait for complete details and can invoice at any stage once ready.</dd></div>
    <div><dt><span class="professional-risk-label urgent">Rush/Urgent</span></dt><dd>Confirm the event time and prioritise time-sensitive jobs.</dd></div>
    <div><dt><span class="professional-risk-label delivery">Delivery plan</span></dt><dd>Arrange local same-day delivery if courier transit would miss the event.</dd></div>
  </dl>
  <p class="professional-risk-note">I record risk concerns in Trello card descriptions and work through options with suppliers or management.</p>
</section>`;

export function renderProfessionalOverview({ aboutMe, professionalSummary }) {
  return `<section class="professional-overview" aria-label="Quick professional overview">
    <h1 id="about-title">${esc(aboutMe.name)}</h1>
    <p class="professional-position">${esc(professionalSummary.headline)}</p>
    <button class="professional-current" type="button" data-current-experience>Current experience at Identify BDA ${arrow}</button>
    <p class="professional-summary">${esc(professionalSummary.body)}</p>
    ${professionalSummary.background ? `<p class="professional-background">${esc(professionalSummary.background)}</p>` : ''}
    <ul class="professional-evidence" aria-label="Professional highlights">
      <li><span class="professional-evidence-icon">${evidenceIcon('clients')}</span><strong>25+</strong><span>Clients supported</span><small>Identify BDA</small></li>
      <li><span class="professional-evidence-icon">${evidenceIcon('suppliers')}</span><strong>20+</strong><span>Suppliers coordinated</span><small>Canada and abroad</small></li>
      <li><span class="professional-evidence-icon">${evidenceIcon('projects')}</span><strong>6–10</strong><span>Projects delivered per month</span><small>Identify BDA</small></li>
      <li><span class="professional-evidence-icon">${evidenceIcon('countries')}</span><strong>3</strong><span>Countries in my journey</span><small>Bangladesh, Malaysia and Canada</small></li>
    </ul>
    <section class="professional-quick-view" aria-labelledby="professional-quick-title">
      <header>
        <h2 class="profile-preview-title" id="professional-quick-title">My work in 30 seconds</h2>
        <p class="profile-preview-excerpt">I move each Trello card to the next list once a stage is complete.</p>
      </header>
      <div>
        ${professionalWorkflow()}
        ${professionalRiskControls()}
        <ul class="professional-proof-list" aria-label="Work examples">
          <li><strong>Conference</strong> I coordinated an approximately $55,000 project with eight vendors over three weeks.</li>
          <li><strong>Client work</strong> I’ve supported 25+ clients, including about 15 repeat clients.</li>
          <li><strong>On site</strong> I helped resolve an incorrect item without delaying the conference.</li>
        </ul>
        <p class="professional-tool-note"><strong>Tools</strong> Trello for job tracking, Excel for quote comparison and tracking, and Wave for payment follow-up.</p>
        <div class="professional-inline-actions"><button type="button" class="professional-work-process-link" data-panel="work">Explore Work Process ${arrow}</button><button type="button" data-current-experience>Current experience ${arrow}</button><button type="button" data-panel="projects">View projects ${arrow}</button></div>
      </div>
    </section>
  </section>`;
}
