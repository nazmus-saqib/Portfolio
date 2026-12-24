import { base } from '../../coordination/defaults.js';

export const multiCityEvent = {
  ...base,
  id: 'multi-city-event',
  storyType: 'case-study',
  title: 'Coordinating Multi-City Event Deliverables',
  year: 'Q3 2026',
  collaboration: 'Project coordination · team delivery',
  summary: 'I coordinated quotes, artwork approvals and production instructions for two Canadian cities and confirmed supplier readiness for collection.',
  challenge: 'Each city needed different artwork and quantities. A supplier had to finish production before the agreed pickup time, and an error in either set of instructions could affect the event.',
  approach: [
    'Organized itemized quotations by city and deliverable, then obtained client approval.',
    'Sent suppliers the approved specifications for each city and passed revised pricing to the client when a better quote came in.',
    'Followed up on production readiness and the required pickup time.',
  ],
  outcome: 'The supplier confirmed that the tracked materials for both cities were ready for collection. I had separate approval and production instructions for each location.',
  tools: ['Quotation comparison', 'Approval coordination', 'Production instructions', 'Readiness follow-up'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Project example',
    facts: [
      { label: 'Period', value: 'Q3 2026' },
      { label: 'Scope', value: 'Two Canadian cities' },
      { label: 'Delivery window', value: 'Short turnaround' },
      { label: 'Handoff', value: 'Supplier collection' },
    ],
    brief: 'In Q3 2026, a client needed event materials on short notice in two Canadian cities. I coordinated the quotes, artwork approvals and production instructions with the client and suppliers for both locations.',
    actions: [
      { title: 'Separate scopes by city', body: 'I itemized each quote by location and deliverable so the client could check the quantities and prices for each event.' },
      { title: 'Pricing change and approval', body: 'When a supplier offered a better price on one item, I shared the revised figure with the client. I sent each supplier the approved artwork, specifications and quantities for its location.' },
      { title: 'Collection readiness', body: 'I checked production progress against the pickup time and asked the supplier to confirm which items were ready for collection.' },
    ],
    ownership: [
      { role: 'Client', body: 'Approved the order by location.' },
      { role: 'Suppliers', body: 'Produced the materials and confirmed readiness for collection.' },
    ],
    resultNote: 'Final pickup, receipt and acceptance of every item remained unconfirmed.',
    resultTitle: 'Materials ready for collection',
    result: 'The supplier confirmed that the tracked materials for both cities were ready for collection. I had separate approval and production instructions for each location.',
    artifacts: [
      {
        id: 'two-location-tracker',
        title: 'Two-location deliverables tracker',
        description: 'Illustrative template with fictional locations and placeholders. It is not an original client tracker or a record of confirmed project milestones.',
        columns: ['Workstream / location', 'Quoted', 'Approved', 'In production', 'Supplier-ready', 'Collected', 'Receipt confirmed'],
        rows: [
          ['[Example workstream / Location A]', '[Status]', '[Status]', '[Status]', '[Confirmation needed]', '[Not yet confirmed]', '[Not yet confirmed]'],
          ['[Example workstream / Location B]', '[Status]', '[Status]', '[Status]', '[Confirmation needed]', '[Not yet confirmed]', '[Not yet confirmed]'],
        ],
      },
    ],
  },
};
