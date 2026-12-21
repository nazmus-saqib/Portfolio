const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));

const stages = [
  {
    id: 'hold', label: 'Hold / Quoted', summary: 'Clarify and quote',
    action: [
      'Ask about missing quantities, sizes and specifications. Confirm the deadline first, and call the client to establish the event date when time is short.',
      'For custom orders, request and compare vendor quotes, negotiate better pricing, add our markup, and provide an estimated finish time.',
      'Send quote options with pickup and delivery pricing. Show rush charges separately and estimate design costs when needed.',
    ],
    watch: ['Missing information, the exact event deadline, vendor lead time and delivery cost.', 'A quote that matches the requested item, quantities and scope.'],
    handoff: 'The client approves the quote before I move the card to Order Processing.',
  },
  {
    id: 'processing', label: 'Order Processing', summary: 'Confirm the plan',
    action: [
      'Move the approved quote card and negotiate with vendors again to confirm they can meet the timeline.',
      'For tight deadlines, arrange rush production and use a local same-day delivery partner if courier transit would take too long.',
      'With enough lead time, consider overseas vendors or lower-cost, longer-production options.',
      'When design work is needed, brief the designer, share designs with the client and coordinate revisions until the client approves.',
    ],
    watch: ['Vendor commitment and actual delivery time.', 'Artwork approvals, revisions and any changes to cost or scope.'],
    handoff: 'Confirm the final requirements, artwork and delivery plan before releasing the order.',
  },
  {
    id: 'production', label: 'Production', summary: 'Release the order',
    action: [
      'Compare vendor options and their commitments. Select the vendor that can deliver the agreed order.',
      'Send the job for execution with the approved specifications and artwork.',
      'Move the Trello card to Production and keep vendor, cost, deadline and order details updated.',
    ],
    watch: ['Vendor commitment to the timeline and agreed pricing.', 'Correct item, quantity, specifications and approved artwork.'],
    handoff: 'The selected vendor executes the job. I monitor its progress.',
  },
  {
    id: 'finishing', label: 'Finishing', summary: 'Track status and touch-ups',
    action: [
      'Follow up by email or phone, or check the vendor’s internal portal for the latest status.',
      'When the order is partly completed or nearly ready, follow up on outstanding finishing work or touch-ups.',
      'Update the Trello card with the current status and expected completion.',
    ],
    watch: ['Remaining corrections, finishing delays and any change to the expected ready time.'],
    handoff: 'Confirm the job is complete before moving it to Ready for delivery/Pick up.',
  },
  {
    id: 'delivery', label: 'Ready for delivery/Pick up', summary: 'Confirm the handoff',
    action: [
      'Confirm the order is complete with the vendor or through the internal portal and email the client that it is ready.',
      'Send pickup details, an expected local delivery time, or courier tracking numbers based on the agreed delivery method.',
      'Update the relevant Trello labels and follow up on delivery to the client.',
    ],
    watch: ['Readiness confirmation, pickup instructions, delivery deadline and tracking.'],
    handoff: 'Once the job is delivered, move the card to Invoicing.',
  },
  {
    id: 'invoicing', label: 'Invoicing', summary: 'Verify billing details',
    action: [
      'Keep the quantity, sell price and delivery charge (when applicable) current on the Trello card.',
      'Accounts can issue a client invoice at any stage when the required billing information is complete and the Missing info label is cleared.',
      'Check supplier invoices against the agreed prices. Report discrepancies to the vendor and involve the accounts team.',
    ],
    watch: ['Missing billing information, quoted versus invoiced prices and whether the client invoice has been sent.'],
    handoff: 'Accounts issues the invoice. I maintain accurate job details and follow up on supplier discrepancies.',
  },
  {
    id: 'payable', label: 'Accounts Payable', summary: 'Follow up on payment',
    action: [
      'Accounts manages payments and accounting.',
      'I send follow-up emails to clients to clear outstanding payments.',
    ],
    watch: ['Outstanding payments and any invoice questions that require follow-up.'],
    handoff: 'Accounts manages payment processing and collection, with client follow-up support from me.',
  },
];

const routes = [
  {
    id: 'regular', label: 'Regular order',
    steps: ['Confirm quantity, size and deadline', 'Quote pickup and delivery options with prices'],
  },
  {
    id: 'rush', label: 'Rush order',
    steps: ['Confirm the event date and days available', 'Arrange vendor rush options and list rush charges separately', 'Use local same-day delivery when courier transit is too long'],
  },
  {
    id: 'custom', label: 'Custom order',
    steps: ['Compare vendor quotes and negotiate pricing', 'Add markup, delivery details and estimated finish time', 'Apply rush production and local delivery options to rush custom orders'],
  },
];

const cardFields = ['Quantity', 'Size', 'Vendor name', 'Item model', 'Deadline', 'Cost', 'Sell price', 'Delivery charge (if applicable)', 'Delivery by / partner'];

const cardLabels = [
  { id: 'missing', name: 'Missing info', description: 'Hold invoicing until required details are complete.' },
  { id: 'rush', name: 'Rush/Urgent', description: 'Prioritize a tight deadline.' },
  { id: 'shipping', name: 'Shipping', description: 'Plan delivery to the customer.' },
  { id: 'pickup', name: 'Pick Up details sent', description: 'Pickup instructions have reached the client.' },
  { id: 'design', name: 'Design', description: 'Our team is coordinating design work.' },
  { id: 'invoiced', name: 'Invoiced', description: 'The client invoice has been sent.' },
];

const issues = [
  {
    id: 'order-change', label: 'Client changes the order',
    action: 'I confirm the new requirements, compare the effect on cost and timing, update the quote and supplier instructions, and follow up on the revised approval.',
    decision: 'I coordinate revised pricing and production with the vendor, and the client approves the revised scope.',
  },
  {
    id: 'vendor-error', label: 'A vendor makes an error',
    action: 'I gather evidence, check the original order and confirm what needs correcting. I discuss a correction or reprint with the supplier and keep the client informed of the impact.',
    decision: 'The supplier handles corrective work while I coordinate the revised timing and communicate updates.',
  },
  {
    id: 'deadline', label: 'Deadline at risk',
    action: 'I confirm the client’s event date, flag the risk on the Trello card, negotiate rush production and check local same-day delivery if courier transit is too long.',
    decision: 'I compare the options and explain any rush or delivery charges. The client approves changes to the quote or timing.',
  },
  {
    id: 'price-change', label: 'A vendor raises the price',
    action: 'I compare the revised price with the existing quote, ask what has changed, and check other supplier options or negotiate better terms where appropriate.',
    decision: 'I negotiate with the vendor and communicate any revised quote to the client for approval.',
  },
  {
    id: 'unavailable', label: 'An item is unavailable',
    action: 'I confirm stock and lead time, look for suitable alternatives with current specifications, and compare the delivery and pricing implications.',
    decision: 'I compare suitable vendors and the client approves any change to the product or scope.',
  },
  {
    id: 'invoice', label: 'An invoice does not match',
    action: 'I trace the invoice to the relevant order and estimate, then compare dates, quantities and specifications. I write up the differences for accounts.',
    decision: 'I report the discrepancy to the vendor and involve our accounts team.',
  },
];

const templates = [
  {
    id: 'trello', title: 'Trello',
    description: 'I track progress, risks and the next action in the job card.',
    preview: `<div class="work-preview-card"><strong>Sample job · Promotional items</strong><span class="work-preview-status">Awaiting artwork approval</span><dl><div><dt>Concern</dt><dd>Stock still pending</dd></div><div><dt>Next action</dt><dd>Confirm stock and artwork</dd></div></dl></div>`,
  },
  {
    id: 'excel', title: 'Excel delivery log',
    description: 'I keep production readiness, collection and final receipt separate.',
    preview: `<table class="work-preview-table"><caption>Sample order log</caption><thead><tr><th scope="col">Job</th><th scope="col">Ready</th><th scope="col">Pickup</th><th scope="col">Receipt</th></tr></thead><tbody><tr><th scope="row">A01</th><td>Yes</td><td>Pending</td><td>Pending</td></tr><tr><th scope="row">A02</th><td>Yes</td><td>Yes</td><td>Pending</td></tr></tbody></table>`,
  },
  {
    id: 'wave', title: 'Wave',
    description: 'I compare invoice details with estimates and help accounts follow up.',
    preview: `<dl class="work-preview-lines"><div><dt>Sample estimate</dt><dd>$800</dd></div><div><dt>Supplier invoice</dt><dd>$850</dd></div><div><dt>Difference</dt><dd>$50</dd></div><div><dt>Next action</dt><dd>Clarify with accounts</dd></div></dl>`,
  },
  {
    id: 'quote', title: 'Quote template',
    description: 'I quote quantities, specifications, delivery options and estimated finish time, with rush or design charges shown where applicable.',
    preview: `<div class="work-preview-card"><strong>Sample quotation</strong><dl><div><dt>Item / qty.</dt><dd>Promotional items / 100</dd></div><div><dt>Unit price</dt><dd>$4.50</dd></div><div><dt>Quoted total</dt><dd>$450</dd></div></dl></div>`,
  },
  {
    id: 'artwork', title: 'Artwork setup guide',
    description: 'I confirm the current approved artwork before sending it for production.',
    preview: `<div class="work-preview-card"><strong>Sample artwork · Version 2</strong><ul class="work-preview-checklist"><li><span aria-hidden="true">✓</span>Dimensions and bleed checked</li><li><span aria-hidden="true">✓</span>Quantity confirmed</li><li><span aria-hidden="true">○</span>Client approval pending</li></ul></div>`,
  },
  {
    id: 'email', title: 'Email templates',
    description: 'I ask for clear timing and confirmation when the next handoff is due.',
    preview: `<div class="work-preview-email"><strong>Subject — Sample job / readiness</strong><p>Could you confirm when the order will be ready for collection and flag any changes that could affect pickup?</p></div>`,
  },
];

function renderStageTab(stage, index) {
  return `<button type="button" id="work-stage-${stage.id}" role="tab" aria-label="${escapeHtml(stage.label)}" aria-selected="${index === 0}" aria-controls="work-stage-panel-${stage.id}" tabindex="${index === 0 ? 0 : -1}" class="how-work-stage" data-work-stage="${stage.id}">
    <span class="how-work-stage-number" aria-hidden="true">${index + 1}</span>
    <strong class="how-work-stage-name">${escapeHtml(stage.label)}</strong>
    <span class="how-work-stage-caption">${escapeHtml(stage.summary)}</span>
    <span class="how-work-stage-slot" aria-hidden="true">${index === 0 ? '<span class="how-work-moving-card" data-work-sample-card data-current-stage="hold"><span></span>Job card</span>' : ''}</span>
  </button>`;
}

function renderStagePanel(stage, index) {
  return `<section id="work-stage-panel-${stage.id}" role="tabpanel" aria-labelledby="work-stage-${stage.id}" tabindex="0" class="how-work-stage-panel" data-work-stage-panel="${stage.id}"${index ? ' hidden' : ''}>
    <h3>${escapeHtml(stage.label)}</h3>
    <div class="how-work-stage-actions"><h4>What I do</h4><ul>${stage.action.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div>
    <div class="how-work-stage-watch"><h4>What I watch</h4><ul>${stage.watch.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div>
    <div class="how-work-stage-handoff"><h4>Next handoff</h4><p>${escapeHtml(stage.handoff)}</p></div>
  </section>`;
}

function renderQuoteRoutes() {
  return `<section class="how-work-quote-routing" aria-labelledby="work-routing-title">
    <h2 id="work-routing-title">How I handle a quote request</h2>
    <div class="how-work-route-start"><strong>Clarify requirements</strong><span>Quantity, size, item specifications, deadline and actual event date.</span></div>
    <div class="how-work-routes">${routes.map(route => `<article class="how-work-route" data-work-route="${route.id}">
      <h3>${escapeHtml(route.label)}</h3>
      <ul>${route.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ul>
    </article>`).join('')}</div>
    <p class="how-work-route-note">Design required? Include an estimate for design work in the quote.</p>
  </section>`;
}

function renderRiskControls() {
  return `<section class="how-work-risk" aria-labelledby="work-risk-title">
    <h2 id="work-risk-title">Risk controls in Trello</h2>
    <p class="how-work-description">I keep the job card current and use labels so the team can see priorities, delivery status and billing readiness.</p>
    <div class="how-work-card-fields">
      <h3>Information on each card</h3>
      <ul aria-label="Trello card fields">${cardFields.map(field => `<li>${escapeHtml(field)}</li>`).join('')}</ul>
    </div>
    <div class="how-work-labels">${cardLabels.map(label => `<article class="how-work-label" data-work-label="${label.id}"><h3><span class="how-work-label-dot" aria-hidden="true"></span>${escapeHtml(label.name)}</h3><p>${escapeHtml(label.description)}</p></article>`).join('')}</div>
  </section>`;
}

const chevron = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function renderIssue(issue) {
  return `<details class="how-work-issue" data-work-issue="${issue.id}"${issue.id === 'deadline' ? ' open' : ''}>
    <summary><span>${escapeHtml(issue.label)}</span>${chevron}</summary>
    <div class="how-work-issue-content"><p>${escapeHtml(issue.action)} ${escapeHtml(issue.decision)}</p></div>
  </details>`;
}

function renderTemplate(template) {
  return `<details class="how-work-tool" data-work-template="${template.id}">
    <summary><span>${escapeHtml(template.title)}</span>${chevron}</summary>
    <div class="how-work-tool-content"><p>${escapeHtml(template.description)}</p>
      <div class="work-template-preview">${template.preview}</div>
    </div>
  </details>`;
}

export function renderHowIWork() {
  return `<section id="how-i-work" class="how-i-work" data-how-i-work aria-labelledby="work-title">
    <header class="how-work-header"><h1 id="work-title">Work Process</h1><p>How I coordinate client orders at Identify BDA from the first quote request to delivery, invoicing and payment follow-up.</p></header>
    <section class="how-work-board" aria-labelledby="work-board-title">
      <div class="how-work-board-heading"><h2 id="work-board-title">Seven Trello lists</h2><p>When a stage is complete, I move the job card to the next list.</p></div>
      <div class="how-work-stages" role="tablist" aria-label="Stages" aria-orientation="horizontal">${stages.map(renderStageTab).join('')}</div>
      <div class="how-work-board-controls"><p aria-live="polite" data-work-sample-status><strong>Illustrative job card</strong> · Hold / Quoted</p><button type="button" class="how-work-next" data-work-next>Move card to next list <span aria-hidden="true">→</span></button></div>
      <div class="how-work-board-checks" aria-label="Risk checks at each stage"><strong>Risk checks</strong><span>Confirm the event deadline</span><span>Verify vendor commitment</span><span>Choose a delivery method that meets the deadline</span></div>
      <div class="how-work-invoice-rule"><strong>Invoicing can happen at any stage</strong><p>Accounts can invoice when quantity, sell price and applicable delivery charges are complete and the Missing info label is cleared.</p></div>
      <div class="how-work-stage-panels">${stages.map(renderStagePanel).join('')}</div>
    </section>
    ${renderQuoteRoutes()}
    ${renderRiskControls()}
    <section class="how-work-problems" aria-labelledby="work-issues-title"><h2 id="work-issues-title">When things go wrong</h2>
      <div class="how-work-issues">${issues.map(renderIssue).join('')}</div>
    </section>
    <section class="how-work-learning" aria-label="Currently building"><strong>Currently building</strong><ul aria-label="Skills in development"><li>Advanced Excel</li><li>Process mapping</li><li>Power BI</li></ul></section>
    <section class="how-work-tools" aria-labelledby="work-tools-title"><h2 id="work-tools-title">Tools and templates</h2><p class="how-work-description">Illustrative previews with fictional sample values, based on my coordination methods.</p><div class="how-work-tools-grid">${templates.map(renderTemplate).join('')}</div></section>
  </section>`;
}

const boundWorkPanels = new WeakSet();

export function bindHowIWork(container) {
  const section = container?.matches('[data-how-i-work]') ? container : container?.querySelector('[data-how-i-work]');
  if (!section || boundWorkPanels.has(section)) return section;
  boundWorkPanels.add(section);
  const tabs = [...section.querySelectorAll('[data-work-stage]')];
  const panels = [...section.querySelectorAll('[data-work-stage-panel]')];

  const card = section.querySelector('[data-work-sample-card]');
  const nextButton = section.querySelector('[data-work-next]');
  const status = section.querySelector('[data-work-sample-status]');
  let currentIndex = 0;

  function select(index, focus) {
    const stage = stages[index];
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });

    if (index !== currentIndex) {
      const position = card.getBoundingClientRect();
      tabs[index].querySelector('.how-work-stage-slot').append(card);
      card.dataset.currentStage = stage.id;
      status.innerHTML = `<strong>Illustrative job card</strong> · ${escapeHtml(stage.label)}`;
      nextButton.innerHTML = index === tabs.length - 1
        ? 'Restart workflow <span aria-hidden="true">↻</span>'
        : 'Move card to next list <span aria-hidden="true">→</span>';
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches && card.animate) {
        const target = card.getBoundingClientRect();
        card.getAnimations().forEach(animation => animation.cancel());
        card.animate([
          { transform: `translate(${position.left - target.left}px, ${position.top - target.top}px)` },
          { transform: 'translate(0, 0)' },
        ], { duration: 240, easing: 'ease-out' });
      }
      currentIndex = index;
    }
    if (focus) tabs[index].focus();
  }

  section.addEventListener('click', event => {
    const tab = event.target.closest('[data-work-stage]');
    if (tab && tabs.includes(tab)) {
      select(tabs.indexOf(tab), true);
      return;
    }
    if (event.target.closest('[data-work-next]')) {
      select((currentIndex + 1) % tabs.length, false);
    }
  });

  section.addEventListener('keydown', event => {
    const index = tabs.indexOf(event.target);
    if (index < 0) return;
    const destinations = {
      ArrowDown: (index + 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      ArrowUp: (index + tabs.length - 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(event.key in destinations)) return;
    event.preventDefault();
    select(destinations[event.key], true);
  });

  return section;
}
