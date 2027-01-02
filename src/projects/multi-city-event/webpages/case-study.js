import { base } from '../../coordination/defaults.js';

export const multiCityEvent = {
  ...base,
  id: 'multi-city-event',
  storyType: 'case-study',
  title: 'Coordinating Multi-City Event Deliverables',
  year: 'Q3 2026',
  collaboration: 'Project Coordination · Team Delivery',
  summary: 'I coordinated quotes, artwork approvals and production instructions for two Canadian cities and confirmed supplier readiness for collection.',
  challenge: 'Each city needed different artwork and quantities. A supplier had to finish production before the agreed pickup time, and an error in either set of instructions could affect the event.',
  approach: [
    'Organized itemized quotations by city and deliverable, then obtained client approval.',
    'Sent suppliers the approved specifications for each city and passed revised pricing to the client when a better quote came in.',
    'Followed up on production readiness and the required pickup time.',
  ],
  outcome: 'The supplier confirmed that the tracked materials for both cities were ready for collection. I had separate approval and production instructions for each location.',
  tools: ['Quotation Comparison', 'Approval Coordination', 'Production Instructions', 'Readiness Follow-Up'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Project Example',
    facts: [
      { label: 'Period', value: 'Q3 2026' },
      { label: 'Scope', value: 'Two Canadian Cities' },
      { label: 'Delivery Window', value: 'Short Turnaround' },
      { label: 'Handoff', value: 'Supplier Collection' },
    ],
    brief: 'In Q3 2026, a client needed event materials on short notice in two Canadian cities. I coordinated the quotes, artwork approvals and production instructions with the client and suppliers for both locations.',
    actions: [
      { title: 'Separate Scopes by City', body: 'I itemized each quote by location and deliverable so the client could check the quantities and prices for each event.' },
      { title: 'Pricing Change and Approval', body: 'When a supplier offered a better price on one item, I shared the revised figure with the client. I sent each supplier the approved artwork, specifications and quantities for its location.' },
      { title: 'Collection Readiness', body: 'I checked production progress against the pickup time and asked the supplier to confirm which items were ready for collection.' },
    ],
    ownership: [
      { role: 'Client', body: 'Approved the order by location.' },
      { role: 'Suppliers', body: 'Produced the materials and confirmed readiness for collection.' },
    ],
    resultNote: 'Final pickup, receipt and acceptance of every item remained unconfirmed.',
    resultTitle: 'Materials Ready for Collection',
    result: 'The supplier confirmed that the tracked materials for both cities were ready for collection. I had separate approval and production instructions for each location.',
    artifacts: [
      {
        id: 'two-location-tracker',
        title: 'Two-Location Deliverables Tracker',
        description: 'Illustrative template with fictional locations and placeholders. It is not an original client tracker or a record of confirmed project milestones.',
        columns: ['Workstream / Location', 'Quoted', 'Approved', 'In Production', 'Supplier-Ready', 'Collected', 'Receipt Confirmed'],
        rows: [
          ['[Example Workstream / Location A]', '[Status]', '[Status]', '[Status]', '[Confirmation Needed]', '[Not Yet Confirmed]', '[Not Yet Confirmed]'],
          ['[Example Workstream / Location B]', '[Status]', '[Status]', '[Status]', '[Confirmation Needed]', '[Not Yet Confirmed]', '[Not Yet Confirmed]'],
        ],
      },
    ],
  },
};
