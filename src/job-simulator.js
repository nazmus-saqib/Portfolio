const quantity = 500;
const deadline = 3;
const money = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0, minimumFractionDigits: 0 });
const unitMoney = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });

const suppliers = [
  { id: 'a', name: 'Supplier A', unitPrice: 5.50, deliveryFee: 0, leadDays: 1, risk: 'Low', note: 'Stock confirmed. Production and delivery fit the deadline comfortably.' },
  { id: 'b', name: 'Supplier B', unitPrice: 4.50, deliveryFee: 0, leadDays: 2, risk: 'Medium', note: 'A better price, but stock availability still needs confirmation.' },
  { id: 'c', name: 'Supplier C', unitPrice: 3.50, deliveryFee: 200, leadDays: 3, risk: 'High', pickupRequired: true, note: 'Lowest price. Items are ready on event day. Courier delivery would arrive after the event, so local pickup is required.' },
];
const steps = ['Brief', 'Quotes', 'Approval', 'Outcome'];
const realCaseId = 'human-appeal-ris25-promotion';

export const jobSimulatorMarkup = `<dialog id="job-simulator-dialog" class="job-simulator" aria-labelledby="job-simulator-title">
  <header class="job-sim-header">
    <h2 id="job-simulator-title">Run a job</h2>
    <button type="button" class="job-sim-close" data-job-action="close" aria-label="Close job simulator"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>
  </header>
  <div class="job-sim-body">
    <div class="job-sim-scenario"><span>Fictional scenario</span><p>All supplier quotes, decisions and outcomes are simulated.</p></div>
    <div class="job-sim-progress">
      <p data-job-step="1" aria-live="polite">Step 1 of 4</p>
      <ol aria-label="Job simulation progress" data-job-progress></ol>
    </div>
    <div data-job-content></div>
  </div>
</dialog>`;

function productSubtotal(supplier) {
  return quantity * supplier.unitPrice;
}

function total(supplier) {
  return productSubtotal(supplier) + supplier.deliveryFee;
}

function button(action, label, type = 'primary', disabled = false) {
  return `<button type="button" class="job-sim-button job-sim-button--${type}" data-job-action="${action}"${disabled ? ' disabled' : ''}>${label}</button>`;
}

function quote(supplier, selected) {
  const daysRemaining = deadline - supplier.leadDays;
  const deadlineStatus = supplier.pickupRequired
    ? 'Event day · local pickup required'
    : `${daysRemaining} ${daysRemaining === 1 ? 'day' : 'days'} before deadline`;
  const quoteId = `job-supplier-${supplier.id}`;
  return `<label class="job-sim-quote">
    <span class="job-sim-quote-heading"><input type="radio" name="job-supplier" value="${supplier.id}" aria-labelledby="${quoteId}-name" aria-describedby="${quoteId}-price ${quoteId}-costs ${quoteId}-lead ${quoteId}-risk ${quoteId}-date ${quoteId}-note"${selected ? ' checked' : ''}><strong id="${quoteId}-name">${supplier.name}</strong></span>
    <span class="job-sim-price" id="${quoteId}-price"><small>Total delivered cost</small>${money.format(total(supplier))}<small>${unitMoney.format(supplier.unitPrice)} per item</small></span>
    <span class="job-sim-quote-lead" id="${quoteId}-lead">${supplier.leadDays}-day delivery</span>
    <span class="job-sim-costs" id="${quoteId}-costs">
      <span class="job-sim-cost-line"><span>Products</span><strong>${money.format(productSubtotal(supplier))}</strong></span>
      <span class="job-sim-cost-line"><span>${supplier.pickupRequired ? 'Local pickup & delivery' : 'Delivery'}</span><strong>${supplier.deliveryFee ? money.format(supplier.deliveryFee) : 'Included'}</strong></span>
    </span>
    <span class="job-sim-risk job-sim-risk--${supplier.risk.toLowerCase()}" id="${quoteId}-risk">${supplier.risk} risk</span>
    <span class="job-sim-date-fit" id="${quoteId}-date">${deadlineStatus}</span>
    <span class="job-sim-quote-note" id="${quoteId}-note">${supplier.note}</span>
  </label>`;
}

function renderBrief() {
  return `<section class="job-sim-step" aria-labelledby="job-sim-step-title">
    <h3 id="job-sim-step-title" tabindex="-1">The brief</h3>
    <div class="job-sim-request">
      <p class="job-sim-label">Client request</p>
      <p>We need 500 branded promotional items for our event in 3 days. Will it be possible? Please quote and could you please deliver to our event location?</p>
      <dl class="job-sim-request-facts"><div><dt>Quantity</dt><dd>500 items</dd></div><div><dt>Deadline</dt><dd>3 days</dd></div><div><dt>Artwork</dt><dd>Awaiting approval</dd></div></dl>
    </div>
    <p>Start by confirming the quantity, deadline and approval requirements. Then compare three supplier quotes for the same order.</p>
    <div class="job-sim-actions">${button('quotes', 'Compare suppliers')}</div>
  </section>`;
}

function renderQuotes(selectedId) {
  return `<section class="job-sim-step" aria-labelledby="job-sim-step-title">
    <h3 id="job-sim-step-title" tabindex="-1">Compare supplier quotes</h3>
    <div class="job-sim-request job-sim-request--compact"><p><strong>Client request</strong> · ${quantity} branded promotional items with delivery in ${deadline} days.</p></div>
    <p>Estimated totals in CAD include delivery to the event location. Lead times assume prompt artwork approval. Supplier C includes a simulated local pickup and delivery fee.</p>
    <fieldset class="job-sim-suppliers">
      <legend>Choose which supplier to recommend</legend>
      <div class="job-sim-quotes">${suppliers.map(supplier => quote(supplier, supplier.id === selectedId)).join('')}</div>
    </fieldset>
    <div class="job-sim-actions">${button('brief', 'Back to brief', 'secondary')}${button('recommend', 'Recommend supplier', 'primary', !selectedId)}</div>
  </section>`;
}

function renderCard(supplier, status, nextAction) {
  return `<div class="job-sim-tracker" aria-label="Simulated Trello-style job card">
    <p class="job-sim-label">Trello-style job card</p>
    <h4>500 branded items · 3-day deadline</h4>
    <div class="job-sim-tracker-labels"><span class="job-sim-risk job-sim-risk--${supplier.risk.toLowerCase()}">${supplier.risk} risk</span><span class="job-sim-status">${status}</span></div>
    <dl><div><dt>Recommended supplier</dt><dd>${supplier.name}</dd></div><div><dt>${supplier.pickupRequired ? 'Estimated total with local pickup' : 'Estimated delivered total'}</dt><dd><strong>${money.format(total(supplier))} CAD</strong></dd></div><div><dt>Products</dt><dd>${money.format(productSubtotal(supplier))} CAD</dd></div><div><dt>${supplier.pickupRequired ? 'Local pickup & delivery' : 'Delivery'}</dt><dd>${supplier.deliveryFee ? `${money.format(supplier.deliveryFee)} CAD` : 'Included'}</dd></div><div><dt>Lead time</dt><dd>${supplier.leadDays} ${supplier.leadDays === 1 ? 'day' : 'days'}</dd></div><div><dt>Next action</dt><dd>${nextAction}</dd></div></dl>
  </div>`;
}

function renderApproval(supplier) {
  return `<section class="job-sim-step" aria-labelledby="job-sim-step-title">
    <h3 id="job-sim-step-title" tabindex="-1">Make a recommendation</h3>
    <p>You selected ${supplier.name}. As the coordinator, I check supplier commitment and select the vendor based on cost, timing and delivery risk. I confirm the client’s quote and artwork approvals before releasing production.</p>
    ${supplier.pickupRequired ? '<p>Supplier C completes production on event day. I would confirm the pickup time and arrange local collection and delivery to the event through our delivery partner.</p>' : ''}
    ${renderCard(supplier, 'Awaiting approvals', supplier.pickupRequired ? 'Confirm quote and artwork approvals, Day 3 readiness and local pickup with the delivery partner' : 'Confirm supplier commitment and client quote and artwork approvals')}
    <div class="job-sim-actions">${button('quotes', 'Compare again', 'secondary')}${button('release', 'Try to release now', 'secondary')}${supplier.pickupRequired ? button('courier', 'Use supplier courier', 'secondary') : ''}${button('approve', supplier.pickupRequired ? 'Request approvals & arrange local pickup' : 'Request approvals')}</div>
  </section>`;
}

function getOutcome(supplier, approvalRequested, deliveryMethod) {
  if (!approvalRequested) {
    return {
      kind: 'hold', title: 'Approvals needed', status: 'Release on hold',
      explanation: 'The job is still awaiting supplier confirmation and the client’s quote and artwork approvals. In this simulation the order stays on hold, and the three-day deadline is still ticking.',
      nextAction: 'Confirm supplier commitment and follow up on client approvals before releasing production',
      lesson: 'Clear approval ownership helps avoid preventable rework.',
    };
  }
  if (supplier.pickupRequired) {
    if (deliveryMethod === 'courier') {
      return {
        kind: 'late', title: 'Courier delivery misses the event', status: 'Timing decision needed',
        explanation: `Supplier C finishes the order on Day 3, the day of the event. Even with prompt approval, shipping via courier arrives after the event. I would flag the risk and arrange local pickup through our delivery partner. The local pickup alternative has an estimated total of ${money.format(total(supplier))} CAD. Courier charges would need a separate quote.`,
        nextAction: 'Confirm the event delivery time and book local pickup with the delivery partner',
        lesson: 'Production readiness and delivery are separate milestones.',
      };
    }
    return {
      kind: 'watch', title: 'On track for event day with local pickup', status: 'Local pickup to confirm',
      explanation: 'With prompt client quote and artwork approvals and confirmed supplier commitment, Supplier C will have all 500 items ready on Day 3. I arrange local pickup through our delivery partner and coordinate delivery directly to the event location. The schedule has no buffer, so I confirm readiness, pickup and arrival times in advance.',
      nextAction: 'Confirm Day 3 readiness and arrange local pickup and event delivery with the delivery partner',
      lesson: 'Coordinating the final handoff can help a supplier meet a tight deadline.',
    };
  }
  if (supplier.risk === 'Medium') {
    return {
      kind: 'watch', title: 'On track, with stock to confirm', status: 'Stock check pending',
      explanation: 'If stock is confirmed and the client approves the quote and artwork today, the quoted delivery is Day 2 with one day available before the deadline. I confirm that the supplier can commit to the timing before selecting this lower-cost option.',
      nextAction: 'Verify stock, supplier commitment and client approvals before releasing production',
      lesson: 'Price and timing need to be checked against what the supplier can actually deliver.',
    };
  }
  return {
    kind: 'ready', title: 'On track for Day 1', status: 'Ready for production',
    explanation: 'In this simulated run, I confirm the supplier’s commitment and the client approves the quote and artwork today. Stock is confirmed and the quoted delivery is Day 1, leaving two days before the deadline.',
    nextAction: 'Send approved production instructions and follow up on delivery',
    lesson: 'A more expensive quote can offer additional time and lower delivery risk for a fixed deadline.',
  };
}

function renderOutcome(supplier, approvalRequested, deliveryMethod) {
  const result = getOutcome(supplier, approvalRequested, deliveryMethod);
  return `<section class="job-sim-step" aria-labelledby="job-sim-step-title">
    <h3 id="job-sim-step-title" tabindex="-1">Outcome</h3>
    <div class="job-sim-outcome job-sim-outcome--${result.kind}" data-job-outcome="${result.kind}"><p class="job-sim-label">Simulated result</p><h4>${result.title}</h4><p>${result.explanation}</p></div>
    ${renderCard(supplier, result.status, result.nextAction)}
    <div class="job-sim-learn"><h4>What this shows</h4><p>${result.lesson} I keep the next action clear, so the people making decisions and delivering the work know what they need to do.</p></div>
    <div class="job-sim-real-case"><p class="job-sim-label">From my portfolio</p><h4>Human Appeal Canada · RIS 2025</h4><p>See how I worked with Pixel 8, management and suppliers to coordinate promotional materials before the conference.</p>${button('case', 'Read the RIS 2025 case', 'secondary')}</div>
    <div class="job-sim-actions">${button('retry', 'Run again')}</div>
  </section>`;
}

export function bindJobSimulator({ onCase = () => {}, onOpenChange = () => {} } = {}) {
  const dialog = document.querySelector('#job-simulator-dialog');
  const content = dialog.querySelector('[data-job-content]');
  const stepCount = dialog.querySelector('[data-job-step]');
  const progress = dialog.querySelector('[data-job-progress]');
  let step = 0;
  let selectedId = null;
  let approvalRequested = true;
  let deliveryMethod = null;
  let opener = null;
  let pendingCase = false;

  function render({ focus = true } = {}) {
    const supplier = suppliers.find(item => item.id === selectedId);
    stepCount.dataset.jobStep = String(step + 1);
    stepCount.textContent = `Step ${step + 1} of ${steps.length}`;
    progress.innerHTML = steps.map((label, index) => `<li${index === step ? ' aria-current="step"' : ''}${index < step ? ' class="is-complete"' : ''}><span>${index + 1}</span> ${label}</li>`).join('');
    switch (step) {
      case 0: content.innerHTML = renderBrief(); break;
      case 1: content.innerHTML = renderQuotes(selectedId); break;
      case 2: content.innerHTML = renderApproval(supplier); break;
      case 3: content.innerHTML = renderOutcome(supplier, approvalRequested, deliveryMethod); break;
    }
    dialog.scrollTop = 0;
    if (focus) content.querySelector('h3').focus({ preventScroll: true });
  }

  function reset() {
    step = 0;
    selectedId = null;
    approvalRequested = true;
    deliveryMethod = null;
  }

  function open(trigger = document.activeElement) {
    if (dialog.open) return;
    opener = trigger;
    pendingCase = false;
    reset();
    render({ focus: false });
    dialog.showModal();
    content.querySelector('h3').focus({ preventScroll: true });
    onOpenChange(true);
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  dialog.addEventListener('change', event => {
    if (event.target.name !== 'job-supplier') return;
    selectedId = event.target.value;
    content.querySelector('[data-job-action="recommend"]').disabled = false;
  });

  dialog.addEventListener('click', event => {
    const action = event.target.closest('[data-job-action]')?.dataset.jobAction;
    if (!action) return;
    switch (action) {
      case 'close': close(); return;
      case 'brief': step = 0; break;
      case 'quotes': step = 1; break;
      case 'recommend':
        if (!selectedId) return;
        step = 2;
        break;
      case 'approve':
      case 'courier':
      case 'release':
        approvalRequested = action !== 'release';
        deliveryMethod = action === 'courier' ? 'courier' : 'pickup';
        step = 3;
        break;
      case 'retry': reset(); break;
      case 'case': pendingCase = true; close(); return;
      default: return;
    }
    render();
  });

  dialog.addEventListener('close', () => {
    const caseRequested = pendingCase;
    const previousOpener = opener;
    pendingCase = false;
    opener = null;
    if (previousOpener?.isConnected) previousOpener.focus({ preventScroll: true });
    onOpenChange(false);
    if (caseRequested) onCase(realCaseId, previousOpener);
  });

  return { open, close, isOpen: () => dialog.open };
}
