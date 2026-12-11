import { base } from '../../coordination/defaults.js';

export const multiCityEvent = {
  ...base,
  id: 'multi-city-event',
  storyType: 'case-study',
  title: 'Coordinating Multi-City Event Deliverables',
  year: 'Q3 2026',
  collaboration: 'Project coordination · team delivery',
  summary: 'Separate city requirements, shared approvals and supplier-readiness follow-up for a two-location event order.',
  challenge: 'The two Canadian locations needed different artwork and quantities on short deadlines.',
  approach: [
    'Organized itemized quotations by city and deliverable, then obtained client approval.',
    'Issued production instructions with the corresponding specifications and communicated revised pricing after a better supplier quotation became available.',
    'Followed up on production readiness and the required pickup time.',
  ],
  outcome: 'The supplier confirmed the tracked event materials were ready for collection; final receipt and acceptance of every item were not independently established.',
  tools: ['Quotation comparison', 'Approval coordination', 'Production instructions', 'Readiness follow-up'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Project example',
    lead: 'Two event locations meant different artwork, quantities and deadlines. I coordinated quotations, approvals and production instructions, then followed up on readiness for collection.',
    facts: [
      { label: 'Period', value: 'Q3 2026' },
      { label: 'Scope', value: 'Two Canadian cities' },
      { label: 'My contribution', value: 'Quotations, approvals and readiness' },
      { label: 'Established result', value: 'Supplier-ready confirmation' },
    ],
    brief: 'A client needed multiple event deliverables across two Canadian cities. Each location needed the correct artwork, quantities and production instructions within near-term deadlines.',
    responsibilities: [
      'Organized the quotation and requirements by city and deliverable.',
      'Obtained client approval and communicated current supplier instructions.',
      'Followed up on production readiness and the required pickup time.',
    ],
    constraints: [
      'Different artwork and quantities across the two locations.',
      'Near-term event deadlines and a required pickup time.',
      'The supplier confirmed readiness. Final collection and client acceptance were still separate, unverified steps.',
    ],
    actions: [
      { title: 'Separate the workstreams', body: 'I organized itemized quotations and clarified the requirements by city and deliverable.' },
      { title: 'Connect approval to production', body: 'I obtained client approval and issued instructions with the corresponding specifications.' },
      { title: 'Communicate a revised option', body: 'When a better supplier quotation became available for a deliverable, I communicated the revised pricing.' },
      { title: 'Confirm readiness', body: 'I followed up on production readiness and the required pickup time; the supplier confirmed the tracked materials were ready for collection.' },
    ],
    ownership: [
      { role: 'My contribution', body: 'Quotation coordination, client approvals, production instructions and readiness communication.' },
      { role: 'Shared delivery', body: 'Vendors produced the work. The client and other team members retained their decision and execution responsibilities.' },
    ],
    result: 'I coordinated quotations, approved requirements and production instructions for two event locations, and the supplier confirmed the tracked materials were ready for collection.',
    resultNote: 'Final pickup, receipt and acceptance of every item were not independently established in the reviewed correspondence.',
    lessons: [
      'Approvals, production, supplier readiness, collection and final receipt were distinct checkpoints.',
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
