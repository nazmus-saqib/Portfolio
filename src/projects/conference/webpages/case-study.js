import { base } from '../../coordination/defaults.js';

export const conference = {
  ...base,
  id: 'conference',
  storyType: 'case-study',
  title: 'Coordinating a $55,000 conference project',
  year: 'During my current role',
  collaboration: 'Project coordination · team delivery',
  summary: 'Eight vendors, three weeks, and onsite setup at the Metro Toronto Convention Centre.',
  challenge: 'The event had a fixed date and a three-week window to coordinate approvals, delivery and onsite setup.',
  approach: [
    'Coordinated the approximately $55,000 conference project with eight vendors over three weeks.',
    'Supported onsite setup and helped resolve an incorrect backdrop frame without delaying the conference.',
    'Worked as part of the delivery team; client approval, commercial decisions and supplier execution remained with their respective owners.',
  ],
  outcome: 'Helped resolve an incorrect backdrop frame without delaying the conference.',
  tools: ['Vendor coordination', 'Scheduling', 'Onsite support', 'Issue resolution'],
  featured: true,
  coordinationCaseStudy: {
    kind: 'Project example',
    lead: 'A fixed event date required supplier workstreams to align through approvals, production, delivery and onsite setup.',
    facts: [
      { label: 'Project value', value: 'Approximately $55,000' },
      { label: 'Vendor network', value: '8 vendors' },
      { label: 'Coordination period', value: '3 weeks' },
      { label: 'Location', value: 'Metro Toronto Convention Centre' },
    ],
    brief: 'I coordinated vendor readiness and delivery, then supported setup at the Metro Toronto Convention Centre.',
    responsibilities: [
      'Coordinated eight vendors over three weeks.',
      'Supported onsite setup and followed up on delivery issues.',
      'Helped the delivery team resolve the backdrop frame issue.',
    ],
    constraints: [
      'A fixed event date and three-week coordination window.',
      'Eight vendors converging on the same setup.',
      'An incorrect backdrop frame requiring attention before the conference.',
    ],
    actions: [
      { title: 'Connect the moving parts', body: 'I followed up with vendors on requirements, approvals and production timing through the setup handoff.' },
      { title: 'Stay involved at setup', body: 'I supported the onsite team during setup.' },
      { title: 'Help resolve the issue', body: 'I helped the delivery team resolve an incorrect backdrop frame.' },
    ],
    ownership: [
      { role: 'My contribution', body: 'Vendor follow-up, onsite support and assistance with issue resolution.' },
      { role: 'Shared delivery', body: 'Vendors and the onsite team carried out production and setup; my role was coordination and support.' },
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
