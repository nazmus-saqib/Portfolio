import { base } from '../../coordination/defaults.js';

export const multiCityEvent = {
  ...base,
  id: 'multi-city-event',
  storyType: 'case-study',
  title: 'Coordinating Multi-City Event Deliverables',
  year: 'Q3 2026',
  collaboration: 'Project coordination · team delivery',
  summary: 'I coordinated separate artwork and quantities for two cities, updated the client on supplier pricing and confirmed the materials were ready for collection.',
  challenge: 'The two Canadian locations needed different artwork and quantities on short deadlines.',
  approach: [
    'Organized itemized quotations by city and deliverable, then obtained client approval.',
    'Sent suppliers the approved specifications for each city and passed revised pricing to the client when a better quote came in.',
    'Followed up on production readiness and the required pickup time.',
  ],
  outcome: 'The supplier confirmed the tracked materials were ready for collection. Final pickup, receipt and acceptance were still unconfirmed.',
  tools: ['Quotation comparison', 'Approval coordination', 'Production instructions', 'Readiness follow-up'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Project example',
    facts: [
      { label: 'Period', value: 'Q3 2026' },
      { label: 'Scope', value: 'Two Canadian cities' },
      { label: 'My contribution', value: 'Quotations, approvals and readiness' },
      { label: 'Established result', value: 'Supplier-ready confirmation' },
    ],
    brief: 'A client needed event materials on short notice in two Canadian cities. I grouped quotes by location for the client to review, sent suppliers each city’s approved artwork, quantities and production instructions, and followed up on when the materials would be ready for collection.',
    responsibilities: [
      'Organized the quotation and requirements by city and deliverable.',
      'Obtained client approval and communicated current supplier instructions.',
      'Followed up on production readiness and the required pickup time.',
    ],
    constraints: [
      'Different artwork and quantities across the two locations.',
      'Near-term event deadlines and a required pickup time.',
      'Supplier readiness, collection and client acceptance were separate checkpoints.',
    ],
    actionsTitle: 'Coordinating quotes, approvals, and collection',
    actions: [
      { title: 'Organized the order by city', body: 'I clarified what each location needed and organized the itemized quotes by city and deliverable.' },
      { title: 'Turned client approval into supplier instructions', body: 'I got the client’s approval and passed the correct artwork, quantities and specifications to the suppliers for each location.' },
      { title: 'Updated the client on pricing', body: 'When a better supplier quote came in for one item, I shared the revised pricing with the client.' },
      { title: 'Checked readiness and pickup timing', body: 'I followed up on production and the required pickup time. The supplier confirmed the tracked materials were ready for collection.' },
    ],
    ownership: [
      { role: 'My contribution', body: 'I coordinated quotes and client approvals, sent production instructions and followed up on readiness.' },
      { role: 'Shared delivery', body: 'The client approved the work, and suppliers produced the materials.' },
    ],
    resultTitle: 'Materials ready for collection',
    result: 'The supplier confirmed the tracked materials for the two locations were ready for collection.',
    resultNote: 'Final pickup, receipt and acceptance of every item were still unconfirmed in the records I reviewed.',
    lessons: [
      'Tracking approvals, production, collection and final receipt separately made the next follow-up clear.',
      'Tracking each location’s artwork alongside its instructions clarified what suppliers needed to produce.',
    ],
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
