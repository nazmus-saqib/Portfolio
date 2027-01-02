import { base } from '../../coordination/defaults.js';

export const supplierCoordination = {
  ...base,
  id: 'supplier-coordination',
  storyType: 'workflow',
  title: 'Coordinating Multiple Suppliers: From Requirements to Delivery',
  year: '2024–Present',
  collaboration: 'Recurring Coordination Workflow',
  summary: 'I compared supplier capacity, stock and lead times, coordinated artwork approvals and tracked orders through pickup or shipment.',
  challenge: 'A lower quote could come with a larger minimum order, limited stock or a longer lead time. Sourcing could run alongside design revisions, but production depended on final artwork approval.',
  approach: [
    'Clarified specifications, quantities, artwork needs, location, budget considerations and deadline.',
    'Compared quotations, capability, quality, stock and lead times. Sought better terms where appropriate and recommended viable options to the CEO.',
    'Coordinated client artwork approval while I sourced suppliers. Once approved, I gave suppliers the latest instructions and tracked readiness, pickup or shipment.',
  ],
  outcome: 'I provided suppliers with approved artwork, quantities and destination instructions. On a rush order, the client accepted revised pricing and the supplier issued tracking details.',
  tools: ['Excel', 'Trello', 'Quotation Comparison', 'Supplier Communication', 'Wave'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Recurring Workflow',
    facts: [
      { label: 'Period', value: '2024–Present' },
      { label: 'Supplier Network', value: '20+ Vendors' },
      { label: 'Order Types', value: 'Regular, Rush and Custom' },
      { label: 'Decision Owner', value: 'CEO' },
    ],
    brief: 'Since 2024, I’ve coordinated marketing and promotional orders with clients, designers and a network of 20+ suppliers. I compare bids for each brief and recommend viable options to the CEO.',
    actions: [
      { title: 'Supplier Evaluation', body: 'I confirmed quantities, specifications, destinations and due dates. I compared cost, quality, capability, stock and lead times in Excel, negotiated terms and presented the trade-offs to the CEO.' },
      { title: 'Production Release', body: 'I briefed designers and coordinated revisions while suppliers prepared quotes. After client approval, I checked the artwork version and sent the selected supplier the production instructions.' },
      { title: 'Delivery and Billing Controls', body: 'I tracked stock, readiness and pickup or shipment in Trello. I checked supplier invoices against estimates and helped accounts follow up in Wave.' },
    ],
    ownership: [
      { role: 'Client and Designers', body: 'Designers prepared artwork and clients approved the scope and final design.' },
      { role: 'Management and Suppliers', body: 'Management made the commercial decisions. Suppliers produced the orders and confirmed shipment or pickup.' },
    ],
    examples: [
      { title: 'Quantity Change Under a Deadline', body: 'A client cut the quantity on a time-sensitive promotional order. I helped update pricing and present a better option, then followed up on production and shipment. The client accepted the revised offer and the supplier provided tracking. Final receipt before the event remained unconfirmed.' },
      { title: 'Stock and Multiple Destinations', body: 'For an apparel order, I compared supplier pricing and stock, asked for better terms and matched quantities and shipment instructions to each location. I tracked supplier confirmations. Management and the client handled commercial and payment decisions.' },
    ],
    resultTitle: 'Approved Orders Released to Production',
    result: 'I provided suppliers with approved artwork, quantities and destination instructions. On a rush order, the client accepted revised pricing and the supplier issued tracking details.',
    artifacts: [
      {
        id: 'supplier-comparison',
        title: 'Supplier Comparison Template',
        description: 'Illustrative comparison using fictional Vendor A / Vendor B and placeholders. It is not an original supplier quotation or a record of historical prices.',
        columns: ['Criterion', 'Vendor A', 'Vendor B', 'Decision Question / Approval Owner'],
        rows: [
          ['Specification Fit', '[Meets / Clarification Needed]', '[Meets / Clarification Needed]', 'Does the quotation match the approved brief?'],
          ['Total Quoted Cost', '[Illustrative Terms]', '[Illustrative Terms]', 'Are inclusions and setup fees comparable?'],
          ['Capability / Quality', '[Relevant Evidence]', '[Relevant Evidence]', 'Can the supplier make the required item correctly?'],
          ['Stock and Lead Time', '[Confirmed / Pending]', '[Confirmed / Pending]', 'Will stock and production fit the deadline?'],
          ['Pickup / Shipment', '[Collection or Delivery Option]', '[Collection or Delivery Option]', 'Who coordinates the handoff?'],
          ['Delivery Risk', '[Dependency / Concern]', '[Dependency / Concern]', 'What could cause a late or incomplete handoff?'],
          ['Recommendation / Approval Owner', '[Viable Option]', '[Viable Option]', 'Which choice requires a CEO / management decision?'],
        ],
      },
      {
        id: 'supplier-handoff',
        title: 'Production-Release Handoff Checklist',
        description: 'An illustrative checklist reflecting my working method. These fictional prompts are not an original supplier order or proof that an identical standardized checklist was historically deployed.',
        columns: ['Release Check', 'What to Confirm', 'Decision or Next Owner'],
        rows: [
          ['Approved Scope', 'Deliverable, quantity and production method match the agreed brief', 'Client / applicable management owner'],
          ['Current Artwork', 'Correct dimensions, bleed and approved version are available', 'Designer revisions / final client approval'],
          ['Timing and Stock', 'Required date, stock and feasible supplier lead time are checked', 'Supplier confirms feasibility'],
          ['Delivery Instructions', 'Destination or collection arrangement is clear', 'Coordinator confirms handoff details'],
          ['Next Checkpoint', 'Supplier confirmation and follow-up action are recorded', 'Named owner / agreed date'],
        ],
      },
    ],
  },
};
