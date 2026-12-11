import { base } from '../../coordination/defaults.js';

export const changeCoordination = {
  ...base,
  id: 'change-coordination',
  storyType: 'workflow',
  title: 'Managing Project Risks, Changes & Delivery Dependencies',
  year: '2024–present',
  collaboration: 'Recurring coordination workflow',
  summary: 'I checked delivery dependencies and used Trello card descriptions to record risks and next steps.',
  challenge: 'When changing requirements or supplier issues affected the plan, I monitored delivery risks and coordinated a response.',
  approach: [
    'Checked dependencies such as approved artwork, correct specifications, stock, lead times and shipment destinations.',
    'Recorded relevant concerns in Trello card descriptions and discussed important risks or decisions with the CEO or suppliers when needed.',
    'Checked practical options for reducing risks. When a problem occurred, I coordinated corrective action and kept the relevant people informed.',
  ],
  outcome: 'My approach made delivery risks and required decisions easier to see through Trello notes, discussion and follow-up.',
  tools: ['Trello card descriptions', 'Dependency checks', 'Supplier follow-up', 'CEO discussions', 'Issue coordination'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Recurring workflow',
    lead: 'I recorded relevant delivery concerns in Trello card descriptions and discussed risks or decisions with the CEO or suppliers when needed.',
    facts: [
      { label: 'Context', value: 'Ongoing client projects' },
      { label: 'Actual practice', value: 'Notes in Trello card descriptions' },
      { label: 'Discussion', value: 'CEO or suppliers as needed' },
      { label: 'Focus', value: 'Practical mitigation and follow-up' },
    ],
    brief: 'Fixed event dates, artwork approvals, changing quantities and external suppliers shaped the plan. I treated future risks separately from issues that had already occurred and needed correction.',
    responsibilities: [
      'Identified dependencies and warning signs before the next handoff.',
      'Recorded relevant concerns in Trello card descriptions and sought confirmation.',
      'Explained the implications, escalated decisions when needed and followed up on mitigation or correction.',
    ],
    constraints: [
      'Artwork approval, stock and production lead times could determine when work proceeded.',
      'Rush options and scope changes could affect cost, quality and timing.',
      'I followed up on relevant concerns through the working Trello cards and direct conversations.',
    ],
    actions: [
      { title: 'Identify dependencies', body: 'I checked approved artwork, specifications, supplier capacity, stock, lead times, destinations and event dates before the next step.' },
      { title: 'Record the relevant concern', body: 'I recorded relevant risk context in Trello card descriptions and followed up with the people involved.' },
      { title: 'Assess the practical effect', body: 'I assessed possible schedule, cost, quality and delivery effects, then checked deadlines, stock or feasible production options with suppliers.' },
      { title: 'Escalate a decision when needed', body: 'I discussed commercial, scheduling or scope trade-offs with the CEO or supplier as needed. Clients approved changes to their agreed scope.' },
      { title: 'Follow through as conditions change', body: 'I updated the working notes and next actions. When a risk became an issue, I helped coordinate a correction, revised plan or escalation.' },
      { title: 'Example: check artwork readiness', body: 'On a short-deadline, multi-location order, supplied artwork had incorrect dimensions and missing bleed. I requested corrected production files, distinguished items already ready to print and coordinated supplier instructions. I used the check to identify files that needed correction before printing. Time or cost savings were not quantified.' },
    ],
    ownership: [
      { role: 'My contribution', body: 'Dependency checks, relevant Trello notes, supplier confirmation, implications, options and follow-up.' },
      { role: 'CEO / management', body: 'Decided applicable commercial exceptions and priorities.' },
      { role: 'Clients and suppliers', body: 'Clients approved scope and artwork. Suppliers confirmed stock, production feasibility and delivery commitments.' },
      { role: 'Administrative colleagues', body: 'Handled accounting and invoicing.' },
    ],
    result: 'The approach helped make delivery risks and decisions visible and supported follow-up on corrective actions.',
    lessons: [
      'Distinguishing future risks from existing issues helped clarify when corrective action was needed.',
      'A consistent note format would have made ownership and follow-up easier to scan. I included an illustrative version below.',
    ],
    artifacts: [
      {
        id: 'trello-description',
        title: 'Illustrative risk note based on Trello descriptions',
        description: 'Suggested format with fictional data, based on my practice of recording relevant risks in Trello card descriptions. The structured fields are a proposed enhancement, not an original employer record or a standard template I previously used.',
        columns: ['Description field', 'Fictional example'],
        rows: [
          ['Concern', 'Approved artwork has not been received.'],
          ['Potential impact', 'Production may start too late for the requested date.'],
          ['Next action', 'Confirm expected approval and supplier lead time.'],
          ['Decision required', 'Discuss rush production or revised timing with the CEO if needed.'],
          ['Follow-up', '[Owner] / [Agreed date]'],
        ],
      },
      {
        id: 'risk-issue-check',
        title: 'Risk or issue? A practical distinction',
        description: 'Illustrative dependency checks. These examples explain the method; they do not claim a formal risk-scoring practice or a universal record of prevented problems.',
        columns: ['Situation', 'Risk or issue?', 'Practical next step'],
        rows: [
          ['Artwork approval is pending', 'Risk: production may start late', 'Follow up for approval and confirm supplier timing'],
          ['Supplier stock is uncertain', 'Risk: fulfillment may be disrupted', 'Check availability or reservation and discuss options'],
          ['Client changes quantities after quotation', 'Scope / commercial change', 'Review price, timing and approval'],
          ['Output has an incorrect quantity', 'Issue: a problem has occurred', 'Gather evidence and coordinate an agreed correction'],
          ['Shipment receipt has not been confirmed', 'Open delivery status', 'Seek tracking or receipt information before marking complete'],
        ],
      },
    ],
  },
};
