import { base } from '../../coordination/defaults.js';

export const conference = {
  ...base,
  id: 'human-appeal-ris25-promotion',
  storyType: 'case-study',
  title: 'Coordinating Human Appeal Canada’s Marketing and Promotional Materials',
  year: '2025',
  collaboration: 'Project coordination · team delivery',
  summary: 'I coordinated the marketing and promotional materials Human Appeal Canada needed for RIS 2025, from the first quote request through delivery and billing.',
  challenge: 'The branded materials had to be ready by the opening of RIS 2025, within a three-week coordination window.',
  approach: [
    'Received the order requirements from Pixel 8, compared prices from local and overseas vendors, and sent the quote to Pixel 8.',
    'Coordinated eight vendors over three weeks and checked that the client received the marketing and promotional items they needed.',
    'Supported booth setup on site and acted immediately when an incorrect backdrop frame needed attention.',
    'Worked with the internal accounts team to coordinate billing. I followed up on client artwork approvals through Pixel 8. Management made supplier decisions, and vendors handled production.',
  ],
  outcome: 'The client received the materials they needed, and the onsite team and I resolved the backdrop-frame issue without delaying the conference.',
  tools: ['Quote comparison', 'Vendor coordination', 'Scheduling', 'Onsite support', 'Billing coordination'],
  featured: true,
  coordinationCaseStudy: {
    kind: 'Project example',
    facts: [
      { label: 'Project value', value: 'Approximately $55,000' },
      { label: 'Vendor network', value: '8 vendors' },
      { label: 'Coordination period', value: '3 weeks' },
      { label: 'Location', value: 'Metro Toronto Convention Centre' },
    ],
    briefTitle: "Understanding Client's Requirements",
    brief: 'Human Appeal Canada was a Platinum Sponsor at RIS 2025 and needed its branded marketing and promotional materials ready before the conference starts.',
    constraints: [
      'A fixed event date and three-week coordination window.',
      'Production and delivery timelines across eight vendors.',
      'An incorrect backdrop frame requiring attention before the conference.',
    ],
    actionsTitle: 'How I moved the work forward',
    actions: [
      { title: 'Understood the project requirements', body: 'I received the order requirements from Pixel 8, Human Appeal Canada’s event management agency, and confirmed which branded materials were needed.' },
      { title: 'Compared vendor pricing and sent the quote', body: 'I compared quotes from local and overseas vendors to find the best price for the requested items, then sent the quote to Pixel 8.' },
      { title: 'Followed up on production and delivery', body: 'I worked with Pixel 8 on design requirements and artwork approval. I tracked production with vendors, confirmed delivery, and kept the agency updated.' },
      { title: 'Supported booth setup on site', body: 'I helped coordinate the client’s booth setup at the Metro Toronto Convention Centre. When an incorrect backdrop frame needed attention, I acted immediately and worked with the onsite team to resolve it before opening.' },
      { title: 'Coordinated billing', body: 'I worked with the internal accounts team to coordinate billing.' },
    ],
    ownership: [
      { role: 'My contribution', body: 'I worked directly with the Pixel 8 team from the initial order request through project closeout.' },
      { role: 'Shared delivery', body: 'Vendors produced the materials and the onsite team handled installation. I coordinated the handoffs and worked with the onsite team to resolve the frame issue.' },
      { role: 'Supplier decisions and artwork approval', body: 'I gave management the supplier quotes so they could decide which option to proceed with. I followed up on artwork approval through Pixel 8 before production.' },
    ],
    resultTitle: 'Delivery and lessons learned',
    result: 'Human Appeal Canada received the marketing and promotional items they needed. I also helped resolve the backdrop-frame issue without delaying the conference.',
    lessons: [
      'The fixed deadline made it important to check vendor lead times early.',
      'Clear approval owners and checkpoints helped me follow up at each handoff.',
      'Staying involved through setup helped me support the onsite team when the frame issue arose.',
    ],
    artifacts: [
      {
        id: 'timeline',
        title: 'Reconstructed project-control snapshot',
        description: 'An illustrative coordination framework based on the described project. This fictional reconstruction is not the original conference schedule, Gantt chart or cost-control sheet.',
        columns: ['Work stage', 'Main dependency', 'Decision / approval', 'Coordinator follow-up'],
        rows: [
          ['Confirm scope', 'Branded materials, required date and specifications', 'Client / management agreement', 'Clarify owners and target dates'],
          ['Select suppliers', 'Capability, cost and lead times', 'Management commercial approval', 'Compare options and confirm instructions'],
          ['Release production', 'Approved artwork and quantities', 'Client approves content / artwork', 'Confirm the correct version reaches the supplier'],
          ['Deliver materials', 'Supplier readiness and delivery timing', 'Delivery / onsite leads', 'Confirm the client received the items'],
          ['Resolve an exception', 'Incorrect backdrop frame discovered', 'Relevant delivery / management owner', 'Assist the corrective response and track the next action'],
        ],
      },
      {
        id: 'task-tracker',
        title: 'Task tracker template',
        description: 'Illustrative follow-up fields with fictional placeholders. This blank example contains no client or supplier records.',
        columns: ['Work item', 'Owner', 'Target date', 'Status', 'Next action'],
        rows: [['[Deliverable or task]', '[Responsible person]', '[Agreed date]', '[Current stage]', '[Action and follow-up date]']],
      },
    ],
  },
};
