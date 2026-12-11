import { base } from '../../coordination/defaults.js';

export const supplierCoordination = {
  ...base,
  id: 'supplier-coordination',
  storyType: 'workflow',
  title: 'Coordinating Multiple Suppliers: From Requirements to Delivery',
  year: '2024–present',
  collaboration: 'Recurring coordination workflow',
  summary: 'I compared prices, stock and lead times, and checked whether each supplier could make what we needed.',
  challenge: 'I needed to find suitable suppliers when prices, minimum quantities, capabilities, artwork and delivery arrangements varied.',
  approach: [
    'Clarified specifications, quantities, artwork needs, location, budget considerations and deadline.',
    'Compared quotations, capability, quality, stock and lead times. Sought better terms where appropriate and recommended viable options to the CEO.',
    'Coordinated final artwork approval while sourcing continued, then kept supplier instructions, readiness and shipment follow-up current.',
  ],
  outcome: 'This approach helped me keep supplier recommendations, client approvals, production instructions and delivery follow-up connected across projects.',
  tools: ['Excel', 'Trello', 'Quotation comparison', 'Supplier communication', 'Wave'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Recurring workflow',
    lead: 'I weighed price and supplier capability alongside production timing and delivery risk when I made recommendations.',
    facts: [
      { label: 'Context', value: 'Ongoing client projects' },
      { label: 'Supplier network', value: '20+ vendors' },
      { label: 'My role', value: 'Compare, recommend and coordinate' },
    ],
    brief: 'I kept the client, internal team and supplier aligned on the same brief as prices, capabilities, minimum quantities and lead times varied.',
    responsibilities: [
      'Clarified requirements and artwork needs.',
      'Compared quotations, negotiated options and recommended suppliers to the CEO.',
      'Coordinated approvals, supplier handoffs and discrepancy follow-up.',
    ],
    constraints: [
      'The lowest price alone did not establish quality, capability or delivery fit.',
      'Design revisions and sourcing could progress in parallel. Production required final client artwork approval.',
      'Stock availability, split shipments and pickup arrangements could affect the handoff.',
    ],
    actions: [
      { title: 'Clarify the brief', body: 'Before relying on a quote, I confirmed the deliverable, quantity, intended use, artwork, production specifications, destination and required date.' },
      { title: 'Compare viable options', body: 'I compared quotations for cost, capability, quality, stock, production time and delivery feasibility, and sought better terms where appropriate.' },
      { title: 'Recommend the trade-off', body: 'I presented viable options and critical constraints to the CEO. Management retained applicable commercial decisions.' },
      { title: 'Control approvals and instructions', body: 'When a job needed artwork, I coordinated design revisions and final client approval alongside sourcing. I issued production instructions once approvals and specifications were confirmed.' },
      { title: 'Track execution', body: 'I used Trello and Excel to track production, stock availability or reservation, readiness, pickup and shipment requirements. I noted the next action.' },
      { title: 'Resolve discrepancies', body: 'I investigated changes and inconsistencies with suppliers and colleagues, compared supplier invoices with estimates and helped with payment follow-up in Wave.' },
    ],
    ownership: [
      { role: 'My contribution', body: 'Requirements, quotation analysis, negotiation, supplier recommendations, order coordination and follow-up.' },
      { role: 'Decision and execution owners', body: 'The CEO made commercial decisions. Clients approved scope and artwork, designers prepared the artwork, and vendors handled production. Administrative colleagues handled accounting.' },
    ],
    examples: [
      { title: 'Quantity change under a deadline', body: 'On a time-sensitive promotional order, the client reduced the quantity and requested revised pricing. I coordinated an updated quotation and an improved commercial option, then followed production and shipment details. The revised offer was accepted and tracking was provided; final receipt before the event was not established.' },
      { title: 'Stock and multiple destinations', body: 'On an apparel order, I compared supplier pricing and available stock, sought improved terms and coordinated instructions for multiple locations. I kept quantities, supplier confirmation and shipment details aligned; commercial and payment decisions remained with their respective owners.' },
    ],
    result: 'This workflow helped me keep supplier recommendations, client approvals, production instructions and delivery follow-up connected.',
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
