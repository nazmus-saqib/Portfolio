import { base } from '../../coordination/defaults.js';

export const conference = {
  ...base,
  id: 'human-appeal-ris25-promotion',
  storyType: 'case-study',
  title: 'Coordinating Human Appeal Canada’s Marketing and Promotional Materials',
  year: '2025',
  collaboration: 'Project Coordination · Team Delivery',
  summary: 'I coordinated eight vendors in three weeks to deliver promotional materials for RIS 2025 and resolve a booth setup issue before opening.',
  challenge: 'The conference date was fixed. Each vendor needed approved artwork and quantities in time for production and delivery. During setup, the onsite team found an incorrect backdrop frame that put the booth opening at risk.',
  approach: [
    'Received the order requirements from Pixel 8, compared prices from local and overseas vendors, and sent the quote to Pixel 8.',
    'Coordinated eight vendors over three weeks and checked that the client received the marketing and promotional items they needed.',
    'Supported booth setup on site and acted immediately when an incorrect backdrop frame needed attention.',
    'Worked with the internal accounts team to coordinate billing. I followed up on client artwork approvals through Pixel 8. Management made supplier decisions, and vendors handled production.',
  ],
  outcome: 'Human Appeal Canada received the marketing and promotional items it needed. I helped the onsite team resolve the backdrop-frame issue without delaying the conference.',
  tools: ['Quote Comparison', 'Vendor Coordination', 'Scheduling', 'Onsite Support', 'Billing Coordination'],
  featured: true,
  coordinationCaseStudy: {
    kind: 'Project Example',
    facts: [
      { label: 'Project Value', value: 'Approximately $55,000' },
      { label: 'Vendor Network', value: '8 Vendors' },
      { label: 'Coordination Period', value: '3 Weeks' },
      { label: 'Location', value: 'Metro Toronto Convention Centre' },
    ],
    brief: 'Human Appeal Canada, a Platinum Sponsor at RIS 2025, needed branded materials for its booth at the Metro Toronto Convention Centre. I worked with its event agency, Pixel 8, to coordinate approximately $55,000 in marketing and promotional materials across eight vendors in three weeks.',
    actions: [
      { title: 'Scope and Supplier Selection', body: 'I confirmed the order requirements with Pixel 8, compared local and overseas quotes and presented the options to management. Once management selected the suppliers, I sent the quote to Pixel 8.' },
      { title: 'Artwork Approval and Delivery Dependencies', body: 'I coordinated design requirements and artwork approval through Pixel 8. I checked production dates with each vendor, tracked delivery and kept Pixel 8 informed of any outstanding decisions.' },
      { title: 'Onsite Issue Resolution', body: 'I supported booth setup and worked with the onsite team to resolve the incorrect backdrop frame before opening. I then coordinated billing with our accounts team.' },
    ],
    ownership: [
      { role: 'Pixel 8', body: 'The agency was my contact from the initial request through project closeout.' },
      { role: 'Management and Vendors', body: 'Management selected suppliers. Vendors produced the materials and the onsite team installed them.' },
    ],
    resultTitle: 'RIS 2025 Opened on Schedule',
    result: 'Human Appeal Canada received the marketing and promotional items it needed. I helped the onsite team resolve the backdrop-frame issue without delaying the conference.',
    artifacts: [
      {
        id: 'timeline',
        title: 'Reconstructed Project-Control Snapshot',
        description: 'An illustrative coordination framework based on the described project. This fictional reconstruction is not the original conference schedule, Gantt chart or cost-control sheet.',
        columns: ['Work Stage', 'Main Dependency', 'Decision / Approval', 'Coordinator Follow-Up'],
        rows: [
          ['Confirm Scope', 'Branded materials, required date and specifications', 'Client / management agreement', 'Clarify owners and target dates'],
          ['Select Suppliers', 'Capability, cost and lead times', 'Management commercial approval', 'Compare options and confirm instructions'],
          ['Release Production', 'Approved artwork and quantities', 'Client approves content / artwork', 'Confirm the correct version reaches the supplier'],
          ['Deliver Materials', 'Supplier readiness and delivery timing', 'Delivery / onsite leads', 'Confirm the client received the items'],
          ['Resolve an Exception', 'Incorrect backdrop frame discovered', 'Relevant delivery / management owner', 'Assist the corrective response and track the next action'],
        ],
      },
      {
        id: 'task-tracker',
        title: 'Task Tracker Template',
        description: 'Illustrative follow-up fields with fictional placeholders. This blank example contains no client or supplier records.',
        columns: ['Work Item', 'Owner', 'Target Date', 'Status', 'Next Action'],
        rows: [['[Deliverable or Task]', '[Responsible Person]', '[Agreed Date]', '[Current Stage]', '[Action and Follow-Up Date]']],
      },
    ],
  },
};
