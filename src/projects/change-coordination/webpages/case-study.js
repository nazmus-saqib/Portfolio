import { base } from '../../coordination/defaults.js';

export const changeCoordination = {
  ...base,
  id: 'change-coordination',
  storyType: 'workflow',
  title: 'Managing Project Risks, Changes & Delivery Dependencies',
  year: '2024–Present',
  collaboration: 'Recurring Coordination Workflow',
  summary: 'I tracked schedule risks and delivery dependencies in Trello, escalated trade-offs and coordinated artwork corrections before production.',
  challenge: 'An artwork revision, stock shortage or quantity change could put a fixed event date at risk. On one multi-location order, incorrect dimensions and missing bleed made some files unsuitable for production.',
  approach: [
    'Checked dependencies such as approved artwork, correct specifications, stock, lead times and shipment destinations.',
    'Recorded relevant concerns in Trello card descriptions and discussed important risks or decisions with the CEO or suppliers when needed.',
    'Checked practical options for reducing risks. When a problem occurred, I coordinated corrective action and kept the relevant people informed.',
  ],
  outcome: 'I gave the supplier a clear list of files ready for production and files awaiting correction. The Trello notes identified the outstanding decisions and who needed to act.',
  tools: ['Trello Card Descriptions', 'Dependency Checks', 'Supplier Follow-Up', 'CEO Discussions', 'Issue Coordination'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Recurring Workflow',
    facts: [
      { label: 'Period', value: '2024–Present' },
      { label: 'Risk Tracking', value: 'Trello Card Descriptions' },
      { label: 'Escalation', value: 'CEO and Suppliers' },
      { label: 'Example', value: 'Multi-Location Artwork Review' },
    ],
    brief: 'Since 2024, I’ve tracked delivery dependencies and corrective actions in Trello card descriptions for client projects. I discuss changes with suppliers and escalate decisions to the CEO when needed.',
    actions: [
      { title: 'Risk Tracking', body: 'I checked artwork approvals, stock, production lead times and delivery addresses. I recorded each risk, its potential impact and the next action in the Trello card.' },
      { title: 'Change Control', body: 'I asked suppliers to confirm feasible alternatives and compared the cost, quality and timing of each option. I escalated commercial exceptions to the CEO and obtained client approval for scope changes.' },
      { title: 'Corrective Action', body: 'I flagged the incorrect dimensions and missing bleed, requested corrected files and identified which items were ready to print. I updated the supplier’s instructions to distinguish approved files from those awaiting revision.' },
    ],
    ownership: [
      { role: 'Clients and Suppliers', body: 'Clients approved changes to scope and artwork. Suppliers confirmed stock, capacity and timing.' },
      { role: 'Management', body: 'The CEO decided commercial exceptions and priorities.' },
    ],
    resultTitle: 'Production Instructions Updated by Item',
    result: 'I gave the supplier a clear list of files ready for production and files awaiting correction. The Trello notes identified the outstanding decisions and who needed to act.',
    artifacts: [
      {
        id: 'trello-description',
        title: 'Illustrative Risk Note Based on Trello Descriptions',
        description: 'Suggested format with fictional data, based on my practice of recording relevant risks in Trello card descriptions. The structured fields are a proposed enhancement, not an original employer record or a standard template I previously used.',
        columns: ['Description Field', 'Fictional Example'],
        rows: [
          ['Concern', 'Approved artwork has not been received.'],
          ['Potential Impact', 'Production may start too late for the requested date.'],
          ['Next Action', 'Confirm expected approval and supplier lead time.'],
          ['Decision Required', 'Discuss rush production or revised timing with the CEO if needed.'],
          ['Follow-Up', '[Owner] / [Agreed Date]'],
        ],
      },
      {
        id: 'risk-issue-check',
        title: 'Risk or Issue? A Practical Distinction',
        description: 'Illustrative dependency checks. These examples explain the method; they do not claim a formal risk-scoring practice or a universal record of prevented problems.',
        columns: ['Situation', 'Risk or Issue?', 'Practical Next Step'],
        rows: [
          ['Artwork Approval Is Pending', 'Risk: production may start late', 'Follow up for approval and confirm supplier timing'],
          ['Supplier Stock Is Uncertain', 'Risk: fulfillment may be disrupted', 'Check availability or reservation and discuss options'],
          ['Client Changes Quantities After Quotation', 'Scope / commercial change', 'Review price, timing and approval'],
          ['Output Has an Incorrect Quantity', 'Issue: a problem has occurred', 'Gather evidence and coordinate an agreed correction'],
          ['Shipment Receipt Has Not Been Confirmed', 'Open delivery status', 'Seek tracking or receipt information before marking complete'],
        ],
      },
    ],
  },
};
