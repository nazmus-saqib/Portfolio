import { base } from '../../coordination/defaults.js';

export const conference = {
  ...base,
  id: 'human-appeal-ris25-promotion',
  storyType: 'case-study',
  title: 'Coordinating Human Appeal Canada’s Sponsor Booth at RIS 2025',
  year: '2025',
  collaboration: 'Project coordination · team delivery',
  summary: 'I coordinated Human Appeal Canada’s sponsor booth at RIS 2025, from the client’s first quote request through booth setup and billing.',
  challenge: 'The sponsor booth had to be ready for the fixed opening date of RIS 2025, within a three-week coordination window.',
  approach: [
    'Handled the initial quote request, compared prices from local and overseas vendors, and sent the quote to Human Appeal Canada.',
    'Coordinated eight vendors over three weeks and checked that the client received the booth materials they needed.',
    'Coordinated booth setup on site and acted immediately when an incorrect backdrop frame needed attention.',
    'Worked with the internal accounts team to coordinate billing. The client gave approvals, management made commercial decisions, and vendors handled production.',
  ],
  outcome: 'Helped resolve an incorrect backdrop frame without delaying the conference.',
  tools: ['Quote comparison', 'Vendor coordination', 'Scheduling', 'Onsite support', 'Billing coordination'],
  featured: true,
  coordinationCaseStudy: {
    kind: 'Project example',
    lead: 'Human Appeal Canada was a Platinum Sponsor at RIS 2025. I coordinated its booth from the client’s initial quote request through onsite setup and billing.',
    facts: [
      { label: 'Project value', value: 'Approximately $55,000' },
      { label: 'Vendor network', value: '8 vendors' },
      { label: 'Coordination period', value: '3 weeks' },
      { label: 'Location', value: 'Metro Toronto Convention Centre' },
    ],
    brief: 'Human Appeal Canada was a Platinum Sponsor at RIS 2025 and needed its booth ready before the conference opened at the Metro Toronto Convention Centre. I worked with the client from the first quote request and coordinated eight vendors over three weeks.',
    responsibilities: [
      'Handled the client’s initial quote request, compared prices from local and overseas vendors, and sent the quote to Human Appeal Canada.',
      'Coordinated eight vendors over three weeks and followed up with the client through delivery.',
      'Checked that the client received the booth materials they needed and coordinated setup on site.',
      'Acted immediately when an incorrect backdrop frame needed attention before opening.',
      'Coordinated billing with the internal accounts team.',
    ],
    constraints: [
      'A fixed event date and three-week coordination window.',
      'Eight vendors converging on the same setup.',
      'An incorrect backdrop frame requiring attention before the conference.',
    ],
    actions: [
      { title: 'Confirmed the client’s booth requirements', body: 'I took Human Appeal Canada’s initial quote request and confirmed what the client needed for the booth.' },
      { title: 'Compared vendor pricing and sent the quote', body: 'I compared quotes from local and overseas vendors to find the best price for the booth requirements, then sent the quote to Human Appeal Canada.' },
      { title: 'Coordinated vendor handoffs', body: 'I stayed in touch with the client, followed up with vendors on approvals and production, and checked that the booth materials arrived for setup.' },
      { title: 'Coordinated booth setup on site', body: 'I was on site at the Metro Toronto Convention Centre to coordinate setup. When an incorrect backdrop frame needed attention, I acted immediately and worked with the onsite team to resolve it before opening.' },
      { title: 'Coordinated billing', body: 'I worked with the internal accounts team to coordinate billing for Human Appeal Canada.' },
    ],
    ownership: [
      { role: 'My contribution', body: 'I handled client communication and quoting, coordinated vendor delivery and booth setup, and worked with the internal accounts team on billing.' },
      { role: 'Shared delivery', body: 'Vendors produced the materials and the onsite team handled installation. I coordinated the handoffs and worked with the onsite team to resolve the frame issue.' },
      { role: 'Approval boundaries', body: 'I compared vendor and commercial options for the CEO and obtained client artwork approval where needed. Management made commercial decisions.' },
    ],
    result: 'I helped resolve an incorrect backdrop frame without delaying the conference.',
    lessons: [
      'The fixed opening date showed why early checks on supplier dependencies mattered.',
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
          ['Confirm scope', 'Deliverables, event date and specifications', 'Client / management agreement', 'Clarify owners and target dates'],
          ['Select suppliers', 'Capability, cost and lead times', 'Management commercial approval', 'Compare options and confirm instructions'],
          ['Release production', 'Approved artwork and quantities', 'Client approves content / artwork', 'Confirm the correct version reaches the supplier'],
          ['Deliver and set up', 'Supplier readiness and event logistics', 'Delivery / onsite leads', 'Coordinate receipt, sequence and issue follow-up'],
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
