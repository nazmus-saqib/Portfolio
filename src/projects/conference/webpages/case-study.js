import { base } from '../../coordination/defaults.js';

export const conference = {
  ...base,
  id: 'conference',
  storyType: 'case-study',
  title: 'Coordinating Human Appeal’s RIS25 Promotion',
  year: 'During my current role',
  collaboration: 'Project coordination · team delivery',
  summary: 'I coordinated Human Appeal’s RIS25 promotion from the initial quote request through vendor delivery, onsite setup and billing.',
  challenge: 'Human Appeal’s promotion had to be ready for the fixed opening date of RIS25, within a three-week coordination window.',
  approach: [
    'Handled the initial quote request, compared pricing across vendors and sent Human Appeal the quote.',
    'Coordinated eight vendors over three weeks and worked with the internal accounts team on billing.',
    'Supported onsite setup and helped resolve an incorrect backdrop frame without delaying the conference.',
    'Worked as part of the delivery team. The client gave approvals, management made commercial decisions, and vendors handled production.',
  ],
  outcome: 'Helped resolve an incorrect backdrop frame without delaying the conference.',
  tools: ['Quote comparison', 'Vendor coordination', 'Scheduling', 'Onsite support', 'Billing coordination'],
  featured: true,
  coordinationCaseStudy: {
    kind: 'Project example',
    lead: 'I coordinated Human Appeal’s RIS25 promotion from the initial quote request through vendor delivery, onsite setup and billing.',
    facts: [
      { label: 'Project value', value: 'Approximately $55,000' },
      { label: 'Vendor network', value: '8 vendors' },
      { label: 'Coordination period', value: '3 weeks' },
      { label: 'Location', value: 'Metro Toronto Convention Centre' },
    ],
    brief: 'Human Appeal needed its promotion ready for the fixed opening date of RIS25 at the Metro Toronto Convention Centre. I handled the client’s quote request and coordinated eight vendors over three weeks.',
    responsibilities: [
      'Handled the client’s initial quote request, compared vendor prices and sent the quote to Human Appeal.',
      'Coordinated eight vendors over three weeks.',
      'Supported onsite setup and followed up on delivery issues.',
      'Helped the delivery team resolve the backdrop frame issue.',
      'Coordinated billing with the internal accounts team.',
    ],
    constraints: [
      'A fixed event date and three-week coordination window.',
      'Eight vendors converging on the same setup.',
      'An incorrect backdrop frame requiring attention before the conference.',
    ],
    actions: [
      { title: 'Handled the client’s quote request', body: 'I started with Human Appeal’s initial quote request and confirmed what the promotion needed.' },
      { title: 'Compared vendor pricing and sent the quote', body: 'I compared quotes from different vendors to find competitive pricing for the work, then sent the quote to Human Appeal.' },
      { title: 'Coordinated vendor handoffs', body: 'I followed up with vendors on requirements, approvals, production timing and delivery through the setup handoff.' },
      { title: 'Supported onsite setup', body: 'I supported the onsite team at the Metro Toronto Convention Centre and helped resolve an incorrect backdrop frame.' },
      { title: 'Coordinated billing', body: 'I worked with the internal accounts team to coordinate billing for Human Appeal.' },
    ],
    ownership: [
      { role: 'My contribution', body: 'Client quotes, vendor follow-up, onsite support, and coordination with the internal accounts team on billing.' },
      { role: 'Shared delivery', body: 'Vendors and the onsite team carried out production and setup. I coordinated the handoffs and supported the onsite team.' },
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
