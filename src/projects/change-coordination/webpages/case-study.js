import { base } from '../../coordination/defaults.js';

export const changeCoordination = {
  ...base,
  id: 'change-coordination',
  storyType: 'workflow',
  title: 'Managing Project Risks, Changes & Delivery Dependencies',
  year: '2024–present',
  collaboration: 'Recurring coordination workflow',
  summary: 'I checked what could delay delivery, recorded risks and next steps in Trello card descriptions, and coordinated fixes when problems came up.',
  challenge: 'A change in artwork, quantities or supplier timing could affect delivery. I checked what had changed and who needed to decide the next step.',
  approach: [
    'Checked dependencies such as approved artwork, correct specifications, stock, lead times and shipment destinations.',
    'Recorded relevant concerns in Trello card descriptions and discussed important risks or decisions with the CEO or suppliers when needed.',
    'Checked practical options for reducing risks. When a problem occurred, I coordinated corrective action and kept the relevant people informed.',
  ],
  outcome: 'My Trello notes gave the people involved the risk, the decision needed and the next follow-up.',
  tools: ['Trello card descriptions', 'Dependency checks', 'Supplier follow-up', 'CEO discussions', 'Issue coordination'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Recurring workflow',
    facts: [
      { label: 'Context', value: 'Ongoing client projects' },
      { label: 'Actual practice', value: 'Notes in Trello card descriptions' },
      { label: 'Discussion', value: 'CEO or suppliers as needed' },
      { label: 'Focus', value: 'Practical mitigation and follow-up' },
    ],
    brief: 'Artwork approval, quantity changes and supplier timing could affect fixed deadlines. I flagged risks early and recorded next steps in Trello card descriptions. I discussed risks or decisions with the CEO or suppliers when needed and followed up on corrections when an issue had already occurred.',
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
    actionsTitle: 'How I flagged risks and handled changes',
    actions: [
      { title: 'Checked what could hold up delivery', body: 'I checked artwork approvals, specifications, supplier capacity, stock, lead times, destinations and required dates before sending a job to the next step.' },
      { title: 'Recorded the risk and next step', body: 'I wrote down the concern and next step in the Trello card description, then followed up with the people involved.' },
      { title: 'Checked options with suppliers', body: 'I asked suppliers what they could do given their stock, lead times and the deadline. I weighed the effects on cost, quality and delivery.' },
      { title: 'Brought decisions to the right person', body: 'I discussed price, timing or scope trade-offs with the CEO or supplier when needed. The client approved changes to their agreed scope.' },
      { title: 'Followed up when the plan changed', body: 'I updated the Trello card and the next actions. When a problem occurred, I helped arrange a correction or revised plan, or escalated the issue.' },
      { title: 'Example: caught artwork issues before print', body: 'On a multi-location order with a short deadline, I found incorrect dimensions and missing bleed. I requested corrected files, identified the items that were already ready to print and updated the supplier’s instructions. I tracked which files needed correction before production.' },
    ],
    ownership: [
      { role: 'My contribution', body: 'I checked what could delay delivery, recorded the concern and next step, confirmed options with suppliers and followed up.' },
      { role: 'CEO / management', body: 'Decided applicable commercial exceptions and priorities.' },
      { role: 'Clients and suppliers', body: 'Clients approved scope and artwork. Suppliers confirmed stock, production feasibility and delivery commitments.' },
      { role: 'Administrative colleagues', body: 'Handled accounting and invoicing.' },
    ],
    resultTitle: 'How the team tracked corrective work',
    result: 'The Trello notes showed what could delay delivery and who needed to act. I used them to follow up on corrective work.',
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
