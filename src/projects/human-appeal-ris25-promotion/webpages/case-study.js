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
    'Handled the initial quote request, compared prices from local and overseas vendors, and sent the quote to Human Appeal Canada.',
    'Coordinated eight vendors over three weeks and checked that the client received the marketing and promotional items they needed.',
    'Supported booth setup on site and acted immediately when an incorrect backdrop frame needed attention.',
    'Worked with the internal accounts team to coordinate billing. The client gave approvals, management made commercial decisions, and vendors handled production.',
  ],
  outcome: 'The client received the materials they needed, and the onsite team and I resolved the backdrop-frame issue without delaying the conference.',
  tools: ['Quote comparison', 'Vendor coordination', 'Scheduling', 'Onsite support', 'Billing coordination'],
  featured: true,
  coordinationCaseStudy: {
    kind: 'Project example',
    lead: 'I coordinated the marketing and promotional materials Human Appeal Canada needed for RIS 2025. I worked with the client from their initial quote request through delivery and billing.',
    facts: [
      { label: 'Project value', value: 'Approximately $55,000' },
      { label: 'Vendor network', value: '8 vendors' },
      { label: 'Coordination period', value: '3 weeks' },
      { label: 'Location', value: 'Metro Toronto Convention Centre' },
    ],
    brief: 'Human Appeal Canada was a Platinum Sponsor at RIS 2025 and needed its branded materials ready before the conference opened at the Metro Toronto Convention Centre. I confirmed what the client needed and coordinated eight vendors over three weeks.',
    responsibilities: [
      'Handled the client’s initial quote request, compared prices from local and overseas vendors, and sent the quote to Human Appeal Canada.',
      'Coordinated eight vendors over three weeks and followed up with the client through delivery.',
      'Checked that the client received the materials they needed and supported booth setup on site.',
      'Acted immediately when an incorrect backdrop frame needed attention before opening.',
      'Coordinated billing with the internal accounts team.',
    ],
    constraints: [
      'A fixed event date and three-week coordination window.',
      'Production and delivery timelines across eight vendors.',
      'An incorrect backdrop frame requiring attention before the conference.',
    ],
    actions: [
      { title: 'Confirmed what the client needed', body: 'I handled Human Appeal Canada’s initial quote request and confirmed the marketing and promotional items they needed for their brand.' },
      { title: 'Compared vendor pricing and sent the quote', body: 'I compared quotes from local and overseas vendors to find the best price for the requested items, then sent the quote to Human Appeal Canada.' },
      { title: 'Followed up on production and delivery', body: 'I kept the client updated, followed up with vendors on approvals and production, and checked that Human Appeal Canada received the items they needed.' },
      { title: 'Supported booth setup on site', body: 'I helped coordinate the client’s booth setup at the Metro Toronto Convention Centre. When an incorrect backdrop frame needed attention, I acted immediately and worked with the onsite team to resolve it before opening.' },
      { title: 'Coordinated billing', body: 'I worked with the internal accounts team to coordinate billing for Human Appeal Canada.' },
    ],
    ownership: [
      { role: 'My contribution', body: 'I handled client communication and quoting, coordinated the branded materials from sourcing to delivery, and worked with the internal accounts team on billing.' },
      { role: 'Shared delivery', body: 'Vendors produced the materials and the onsite team handled installation. I coordinated the handoffs and worked with the onsite team to resolve the frame issue.' },
      { role: 'Approval boundaries', body: 'I compared vendor and commercial options for the CEO and obtained client artwork approval where needed. Management made commercial decisions.' },
    ],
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
