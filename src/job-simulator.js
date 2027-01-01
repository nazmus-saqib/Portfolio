// These figures describe a fictional order. Keep them separate from case results.
const quantity = 500;
const deadline = 3;
const money = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0, minimumFractionDigits: 0 });
const unitMoney = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });

const suppliers = [
  { id: 'a', name: 'Supplier A', unitPrice: 5.50, deliveryFee: 0, leadDays: 1, risk: 'Low', note: 'Stock confirmed. Two days to spare.' },
  { id: 'b', name: 'Supplier B', unitPrice: 4.50, deliveryFee: 0, leadDays: 2, risk: 'Medium', note: 'One day to spare if stock is available.' },
  { id: 'c', name: 'Supplier C', unitPrice: 3.50, deliveryFee: 200, leadDays: 3, risk: 'High', note: 'Ready on event day. Local pickup required.' },
];

function productSubtotal(supplier) {
  return quantity * supplier.unitPrice;
}

function total(supplier) {
  return money.format(productSubtotal(supplier) + supplier.deliveryFee);
}

function action(id, label, primary = false) {
  return `<button type="button" class="ws-action${primary ? ' ws-primary' : ''}" data-job-action="${id}">${label}</button>`;
}

function quote(supplier) {
  const { id, name, risk, leadDays, deliveryFee, unitPrice, note } = supplier;
  const delivery = deliveryFee ? `+ ${money.format(deliveryFee)} local pickup and delivery` : 'Delivery included';
  return `<button class="ws-quote" data-supplier="${id}" type="button">
    <span class="ws-quote-name">${name}</span>
    <strong>${total(supplier)}</strong>
    <span>${quantity} × ${unitMoney.format(unitPrice)} = ${money.format(productSubtotal(supplier))}</span>
    <span>${delivery}</span>
    <span class="ws-quote-timing">Day ${leadDays} · ${risk.toLowerCase()} risk</span>
    <span>${note}</span>
    <span class="ws-choose">Recommend ${id.toUpperCase()} <span aria-hidden="true">→</span></span>
  </button>`;
}

export function supplierOptions() {
  return `<p class="ws-kicker">Fictional scenario · All costs in CAD</p>
    <h3 tabindex="-1">Which supplier would you recommend?</h3>
    <p>The client needs ${quantity} branded promotional items delivered to an event in ${deadline} days. Each quote includes delivery and assumes prompt artwork approval.</p>
    <div class="ws-quotes">${suppliers.map(quote).join('')}</div>`;
}

function approval(supplier) {
  const pickup = supplier.deliveryFee > 0;
  const condition = pickup
    ? 'Production ends on event day. Our delivery partner can collect the order locally. The supplier’s courier would arrive after the event.'
    : supplier.id === 'b'
      ? 'The supplier still needs to confirm stock. I’d ask them to reserve all 500 items before promising the date.'
      : 'The higher price buys two days of breathing room. I’d confirm the delivery window with the supplier.';
  return `<p class="ws-kicker">Fictional scenario · Recommendation</p>
    <h3 tabindex="-1">${supplier.name} · ${total(supplier)} CAD${pickup ? ' with local pickup' : ' delivered'}</h3>
    <p>${condition}</p>
    <p>Management selects the supplier. The client approves the quote and artwork. What would you do next?</p>
    <div class="ws-actions">
      ${action('approve', pickup ? 'Request approvals & arrange local pickup' : 'Request approvals', true)}
      ${pickup ? action('courier', 'Request approvals & use courier') : ''}
      ${action('release', 'Release without approval')}
      ${action('retry', 'Compare again')}
    </div>`;
}

function outcome(supplier, choice) {
  if (choice === 'release') return {
    kind: 'hold', title: 'Approvals needed',
    note: 'I hold production and follow up with management and the client. Starting now could mean paying for a whole batch the client cannot use.',
  };
  if (choice === 'courier') return {
    kind: 'late', title: 'Courier delivery misses the event',
    note: `The courier cannot deliver on Day 3. I’d propose local pickup through our delivery partner for a delivered total of ${total(supplier)} CAD. Courier charges would need a separate quote.`,
  };
  if (supplier.id === 'c') return {
    kind: 'watch', title: 'On track for event day with local pickup',
    note: `With approvals in hand, I confirm the release time and book our delivery partner. The ${total(supplier)} CAD total includes ${money.format(supplier.deliveryFee)} for pickup and delivery. There’s no time to spare if production slips.`,
  };
  if (supplier.id === 'b') return {
    kind: 'watch', title: 'Stock still needs confirmation',
    note: `Even with approvals, the Day 2 delivery depends on stock. I hold the ${total(supplier)} CAD order until the supplier confirms all 500 items. If stock falls short, I bring an alternative back to management.`,
  };
  return {
    kind: 'ready', title: 'On track for Day 1',
    note: `Management and the client approve the order. The supplier confirms stock and delivery. At ${total(supplier)} CAD, the order costs more but leaves two days to handle delays.`,
  };
}

function result(supplier, choice) {
  const { kind, title, note } = outcome(supplier, choice);
  return `<div data-job-outcome="${kind}">
    <p class="ws-kicker">Simulated result · ${supplier.name}</p>
    <h3 tabindex="-1">${title}</h3>
    <p>${note}</p>
    <div class="ws-actions">${action('retry', 'Try again', true)}${action('back', 'Change my decision')}</div>
  </div>`;
}

// The enclosing disclosure persists while only the decision changes.
export function bindSupplierDecision(sample) {
  const panel = sample.querySelector('[data-job-content]');
  let supplier;
  panel.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const { supplier: id, jobAction: choice } = button.dataset;
    if (id) supplier = suppliers.find(item => item.id === id);
    if (!supplier) return;
    if (choice === 'retry') {
      panel.innerHTML = supplierOptions();
      panel.querySelector(`[data-supplier="${supplier.id}"]`).focus();
      return;
    }
    panel.innerHTML = id || choice === 'back' ? approval(supplier) : result(supplier, choice);
    panel.querySelector('h3').focus();
  });
}
