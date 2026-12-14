import { base } from '../../coordination/defaults.js';

export const supplierCoordination = {
  ...base,
  id: 'supplier-coordination',
  storyType: 'workflow',
  title: 'Coordinating Multiple Suppliers: From Requirements to Delivery',
  year: '2024–present',
  collaboration: 'Recurring coordination workflow',
  summary: 'I matched the client’s requirements to suppliers’ prices, stock and lead times, then coordinated approvals, production and delivery follow-up.',
  challenge: 'Supplier quotes came with different prices, minimum quantities, production capabilities and delivery options. I had to find options that fit the client’s brief and deadline.',
  approach: [
    'Clarified specifications, quantities, artwork needs, location, budget considerations and deadline.',
    'Compared quotations, capability, quality, stock and lead times. Sought better terms where appropriate and recommended viable options to the CEO.',
    'Coordinated client artwork approval while I sourced suppliers. Once approved, I gave suppliers the latest instructions and tracked readiness, pickup or shipment.',
  ],
  outcome: 'I passed the approved brief to suppliers and tracked the next step in production or delivery.',
  tools: ['Excel', 'Trello', 'Quotation comparison', 'Supplier communication', 'Wave'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Recurring workflow',
    facts: [
      { label: 'Context', value: 'Ongoing client projects' },
      { label: 'Supplier network', value: '20+ vendors' },
      { label: 'My role', value: 'Compare, recommend and coordinate' },
    ],
    brief: 'I turned each client request into a brief and used it to compare what suppliers could produce, when they could deliver and what they would charge. The same brief guided client approval and the production instructions I sent to the selected supplier.',
    responsibilities: [
      'Clarified requirements and artwork needs.',
      'Compared quotations, negotiated options and recommended suppliers to the CEO.',
      'Coordinated approvals, supplier handoffs and discrepancy follow-up.',
    ],
    constraints: [
      'Price, quality, capability and delivery timing all mattered when I compared quotes.',
      'Design revisions and sourcing could progress in parallel. Production required final client artwork approval.',
      'Stock availability, split shipments and pickup arrangements could affect the handoff.',
    ],
    actionsTitle: 'Comparing suppliers and coordinating production',
    actions: [
      { title: 'Confirmed the client’s brief', body: 'I confirmed the deliverable, quantity, intended use, artwork, specifications, destination and required date so suppliers could quote on the same requirements.' },
      { title: 'Compared quotes and negotiated terms', body: 'I compared cost, capability, quality, stock, production time and delivery options. I asked for better terms where appropriate.' },
      { title: 'Brought options to the CEO', body: 'I showed the CEO which suppliers could meet the brief and where price, capability or timing differed. Management made the commercial decisions.' },
      { title: 'Sent suppliers the approved instructions', body: 'I worked with designers on artwork revisions while I sourced suppliers. After final client approval and specification checks, I sent the supplier the production instructions.' },
      { title: 'Followed up through pickup or shipment', body: 'I tracked stock availability or reservations, production and readiness in Trello and Excel. I followed up on pickup or shipment requirements and recorded the next action.' },
      { title: 'Checked discrepancies with suppliers and accounts', body: 'I checked changes with suppliers and colleagues, compared supplier invoices with estimates and helped with payment follow-up in Wave.' },
    ],
    ownership: [
      { role: 'My contribution', body: 'I confirmed requirements, compared quotes, negotiated terms, recommended suppliers and followed up on orders.' },
      { role: 'Decision and execution owners', body: 'The CEO made commercial decisions. Clients approved scope and artwork, designers prepared the artwork, and vendors handled production. Administrative colleagues handled accounting.' },
    ],
    examples: [
      { title: 'Quantity change under a deadline', body: 'A client cut the quantity on a time-sensitive promotional order. I helped update pricing and present a better option, then followed up on production and shipment. The client accepted the revised offer and the supplier provided tracking. Final receipt before the event was still unconfirmed.' },
      { title: 'Stock and multiple destinations', body: 'For an apparel order, I compared supplier pricing and stock, asked for better terms and matched quantities and shipment instructions to each location. I tracked supplier confirmations. Management and the client handled commercial and payment decisions.' },
    ],
    resultTitle: 'From approval to pickup or shipment',
    result: 'These checks helped me carry the approved client requirements into production and follow up with suppliers through pickup or shipment.',
    lessons: [
      'Delivery risk and capability mattered as much as price.',
      'When requirements changed, current instructions and clear approval ownership mattered at each handoff.',
    ],
    artifacts: [
      {
        id: 'supplier-comparison',
        title: 'Supplier comparison template',
        description: 'Illustrative comparison using fictional Vendor A / Vendor B and placeholders. It is not an original supplier quotation or a record of historical prices.',
        columns: ['Criterion', 'Vendor A', 'Vendor B', 'Decision question / approval owner'],
        rows: [
          ['Specification fit', '[Meets / clarification needed]', '[Meets / clarification needed]', 'Does the quotation match the approved brief?'],
          ['Total quoted cost', '[Illustrative terms]', '[Illustrative terms]', 'Are inclusions and setup fees comparable?'],
          ['Capability / quality', '[Relevant evidence]', '[Relevant evidence]', 'Can the supplier make the required item correctly?'],
          ['Stock and lead time', '[Confirmed / pending]', '[Confirmed / pending]', 'Will stock and production fit the deadline?'],
          ['Pickup / shipment', '[Collection or delivery option]', '[Collection or delivery option]', 'Who coordinates the handoff?'],
          ['Delivery risk', '[Dependency / concern]', '[Dependency / concern]', 'What could cause a late or incomplete handoff?'],
          ['Recommendation / approval owner', '[Viable option]', '[Viable option]', 'Which choice requires a CEO / management decision?'],
        ],
      },
      {
        id: 'supplier-handoff',
        title: 'Production-release handoff checklist',
        description: 'An illustrative checklist reflecting my working method. These fictional prompts are not an original supplier order or proof that an identical standardized checklist was historically deployed.',
        columns: ['Release check', 'What to confirm', 'Decision or next owner'],
        rows: [
          ['Approved scope', 'Deliverable, quantity and production method match the agreed brief', 'Client / applicable management owner'],
          ['Current artwork', 'Correct dimensions, bleed and approved version are available', 'Designer revisions / final client approval'],
          ['Timing and stock', 'Required date, stock and feasible supplier lead time are checked', 'Supplier confirms feasibility'],
          ['Delivery instructions', 'Destination or collection arrangement is clear', 'Coordinator confirms handoff details'],
          ['Next checkpoint', 'Supplier confirmation and follow-up action are recorded', 'Named owner / agreed date'],
        ],
      },
    ],
  },
};
