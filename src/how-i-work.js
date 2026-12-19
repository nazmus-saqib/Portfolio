const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));

const stages = [
  {
    id: 'hold', label: 'Hold / Quoted',
    action: ['Clarify requirements and specifications', 'Request and compare quotes', 'Negotiate and recommend a supplier'],
    watch: ['Lead time against the client’s deadline', 'Stock and specification fit', 'Quote accuracy before approval'],
    decision: ['Management selects the supplier', 'Client approves quote and scope'],
  },
  {
    id: 'processing', label: 'Processing',
    action: ['Coordinate artwork and revisions', 'Confirm quantities and specifications', 'Follow up on approvals'],
    watch: ['Artwork version, dimensions and bleed', 'Changes affecting price', 'Production release deadline'],
    decision: ['Client approves artwork and scope', 'Management decides commercial changes'],
  },
  {
    id: 'production', label: 'Production',
    action: ['Send current approved instructions', 'Track supplier progress in Trello and Excel', 'Follow up on issues and milestones'],
    watch: ['Stock and production lead time', 'Artwork and specification errors', 'Risks to delivery'],
    decision: ['Supplier confirms feasibility and production', 'Management reviews commercial exceptions'],
  },
  {
    id: 'finishing', label: 'Finishing',
    action: ['Confirm quantities and specifications', 'Follow up on outstanding corrections', 'Prepare collection or shipment'],
    watch: ['Shortages and finishing errors', 'Corrections still needed', 'Supplier readiness date'],
    decision: ['Supplier confirms readiness', 'Management reviews cost and schedule changes'],
  },
  {
    id: 'delivery', label: 'Ready for delivery',
    action: ['Confirm collection or shipping instructions', 'Follow up on tracking', 'Confirm final receipt'],
    watch: ['Pickup time and destination', 'Split shipments', 'Collection and receipt confirmations'],
    decision: ['Supplier confirms shipping arrangements', 'Client confirms receipt'],
  },
  {
    id: 'invoicing', label: 'Invoicing',
    action: ['Check invoices against estimates', 'Investigate discrepancies', 'Share written clarifications with accounts'],
    watch: ['Order dates and quantities', 'Quoted and invoiced amounts', 'Open follow-ups in Wave'],
    decision: ['Accounts handles invoicing and payment', 'Management decides commercial exceptions'],
  },
];

const issues = [
  {
    id: 'order-change', label: 'Client changes the order',
    action: 'I confirm the new requirements, compare the effect on cost and timing, update the quote and supplier instructions, and follow up on the revised approval.',
    decision: 'The client approves the revised scope. Management decides applicable commercial changes.',
  },
  {
    id: 'vendor-error', label: 'A vendor makes an error',
    action: 'I gather evidence, check the original order and confirm what needs correcting. I discuss a correction or reprint with the supplier and keep the client informed of the impact.',
    decision: 'The supplier handles the corrective work. I raise any commercial or scheduling decision with management.',
  },
  {
    id: 'deadline', label: 'Deadline at risk',
    action: 'I flag the risk in the Trello card description, check stock, rush production or alternative dates with the supplier, and explain the options early.',
    decision: 'Management reviews price and timing trade-offs. The client decides whether a revised deadline is acceptable.',
  },
  {
    id: 'price-change', label: 'A vendor raises the price',
    action: 'I compare the revised price with the existing quote, ask what has changed, and check other supplier options or negotiate better terms where appropriate.',
    decision: 'I present the options to management for a commercial decision and communicate any agreed quote revision to the client.',
  },
  {
    id: 'unavailable', label: 'An item is unavailable',
    action: 'I confirm stock and lead time, look for suitable alternatives with current specifications, and compare the delivery and pricing implications.',
    decision: 'Management selects the commercial option. The client approves any change to the product or scope.',
  },
  {
    id: 'invoice', label: 'An invoice does not match',
    action: 'I trace the invoice to the relevant order and estimate, then compare dates, quantities and specifications. I write up the differences for accounts.',
    decision: 'The office administrator handles accounting and payment follow-up. Management reviews any applicable commercial issue.',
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
    description: 'I record the item, quantity, agreed specifications and price for review.',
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
  return `<button type="button" id="work-stage-${stage.id}" role="tab" aria-selected="${index === 0}" aria-controls="work-stage-panel-${stage.id}" tabindex="${index === 0 ? 0 : -1}" class="how-work-stage" data-work-stage="${stage.id}">
    <span class="how-work-stage-number" aria-hidden="true">${index + 1}</span>
    <span>${escapeHtml(stage.label)}</span>
  </button>`;
}

function renderStagePanel(stage, index) {
  return `<section id="work-stage-panel-${stage.id}" role="tabpanel" aria-labelledby="work-stage-${stage.id}" tabindex="0" class="how-work-stage-panel" data-work-stage-panel="${stage.id}"${index ? ' hidden' : ''}>
    <h3>${escapeHtml(stage.label)}</h3>
    <div class="how-work-stage-actions"><h4>What I do</h4><ul>${stage.action.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div>
    <div class="how-work-stage-watch"><h4>What I watch</h4><ul>${stage.watch.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div>
    <div class="how-work-stage-decisions"><h4>Who decides</h4><ul>${stage.decision.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div>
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
    <header class="how-work-header"><h1 id="work-title">Work Process</h1><p>How a job moves from request to invoice at Identify BDA. Select a stage.</p></header>
    <div class="how-work-grid">
      <section class="how-work-card" aria-label="A job from quote to delivery">
        <div class="how-work-stages-layout">
          <div class="how-work-stages" role="tablist" aria-label="Stages" aria-orientation="vertical">${stages.map(renderStageTab).join('')}</div>
          <div class="how-work-stage-panels">${stages.map(renderStagePanel).join('')}</div>
        </div>
      </section>
      <section class="how-work-problems" aria-labelledby="work-issues-title"><h2 id="work-issues-title">When things go wrong</h2>
        <div class="how-work-issues">${issues.map(renderIssue).join('')}</div>
      </section>
    </div>
    <section class="how-work-tools" aria-labelledby="work-tools-title"><h2 id="work-tools-title">Tools and templates</h2><p class="how-work-description">Illustrative previews with fictional sample values, based on my coordination methods.</p><div class="how-work-tools-grid">${templates.map(renderTemplate).join('')}</div></section>
    <footer class="how-work-learning"><strong>Currently building</strong><ul aria-label="Skills in development"><li>Advanced Excel</li><li>Process mapping</li><li>Power BI</li></ul><p>Practice projects use fictional data.</p></footer>
  </section>`;
}

const boundWorkPanels = new WeakSet();

export function bindHowIWork(container) {
  const section = container?.matches('[data-how-i-work]') ? container : container?.querySelector('[data-how-i-work]');
  if (!section || boundWorkPanels.has(section)) return section;
  boundWorkPanels.add(section);
  const tabs = [...section.querySelectorAll('[data-work-stage]')];
  const panels = [...section.querySelectorAll('[data-work-stage-panel]')];

  function select(index, focus) {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
    if (focus) tabs[index].focus();
  }

  section.addEventListener('click', event => {
    const tab = event.target.closest('[data-work-stage]');
    if (!tab || !tabs.includes(tab)) return;
    select(tabs.indexOf(tab), true);
  });

  section.addEventListener('keydown', event => {
    const index = tabs.indexOf(event.target);
    if (index < 0) return;
    const destinations = {
      ArrowDown: (index + 1) % tabs.length,
      ArrowUp: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(event.key in destinations)) return;
    event.preventDefault();
    select(destinations[event.key], true);
  });

  return section;
}
