import { base } from '../../coordination/defaults.js';

export const supplierCoordination = {
  ...base,
  id: 'supplier-coordination',
  storyType: 'workflow',
  title: 'Coordinating Multiple Suppliers: From Requirements to Delivery',
  year: '2024–present',
  collaboration: 'Recurring coordination workflow',
  summary: 'I compared supplier capacity, stock and lead times, coordinated artwork approvals and tracked orders through pickup or shipment.',
  challenge: 'A lower quote could come with a larger minimum order, limited stock or a longer lead time. Sourcing could run alongside design revisions, but production depended on final artwork approval.',
  approach: [
    'Clarified specifications, quantities, artwork needs, location, budget considerations and deadline.',
    'Compared quotations, capability, quality, stock and lead times. Sought better terms where appropriate and recommended viable options to the CEO.',
    'Coordinated client artwork approval while I sourced suppliers. Once approved, I gave suppliers the latest instructions and tracked readiness, pickup or shipment.',
  ],
  outcome: 'I provided suppliers with approved artwork, quantities and destination instructions. On a rush order, the client accepted revised pricing and the supplier issued tracking details.',
  tools: ['Excel', 'Trello', 'Quotation comparison', 'Supplier communication', 'Wave'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Recurring workflow',
    facts: [
      { label: 'Period', value: '2024–present' },
      { label: 'Supplier network', value: '20+ vendors' },
      { label: 'Order types', value: 'Regular, rush and custom' },
      { label: 'Decision owner', value: 'CEO' },
    ],
    brief: 'Since 2024, I’ve coordinated marketing and promotional orders with clients, designers and a network of 20+ suppliers. I compare bids for each brief and recommend viable options to the CEO.',
    actions: [
      { title: 'Supplier evaluation', body: 'I confirmed quantities, specifications, destinations and due dates. I compared cost, quality, capability, stock and lead times in Excel, negotiated terms and presented the trade-offs to the CEO.' },
      { title: 'Production release', body: 'I briefed designers and coordinated revisions while suppliers prepared quotes. After client approval, I checked the artwork version and sent the selected supplier the production instructions.' },
      { title: 'Delivery and billing controls', body: 'I tracked stock, readiness and pickup or shipment in Trello. I checked supplier invoices against estimates and helped accounts follow up in Wave.' },
    ],
    ownership: [
      { role: 'Client and designers', body: 'Designers prepared artwork and clients approved the scope and final design.' },
      { role: 'Management and suppliers', body: 'Management made the commercial decisions. Suppliers produced the orders and confirmed shipment or pickup.' },
    ],
    examples: [
      { title: 'Quantity change under a deadline', body: 'A client cut the quantity on a time-sensitive promotional order. I helped update pricing and present a better option, then followed up on production and shipment. The client accepted the revised offer and the supplier provided tracking. Final receipt before the event remained unconfirmed.' },
      { title: 'Stock and multiple destinations', body: 'For an apparel order, I compared supplier pricing and stock, asked for better terms and matched quantities and shipment instructions to each location. I tracked supplier confirmations. Management and the client handled commercial and payment decisions.' },
    ],
    resultTitle: 'Approved orders released to production',
    result: 'I provided suppliers with approved artwork, quantities and destination instructions. On a rush order, the client accepted revised pricing and the supplier issued tracking details.',
    artifacts: [
      {
        id: 'supplier-comparison',
        title: 'Supplier comparison template',
        description: 'Illustrative comparison using fictional Vendor A / Vendor B and placeholders. It is not an original supplier quotation or a record of historical prices.',
        columns: ['Criterion', 'Vendor A', 'Vendor B', 'Decision question / approval owner'],
        rows: [
          ['Specification fit', '[Meets / clarification needed]', '[Meets / clarification needed]', 'Does the quotation match the approved brief?'],
          ['Total quoted cost', '[Illustrative terms]', '[Illustrative terms]', 'Are inclusions and setup fees comparable?'],
          ['Capability / quality', '[Relevant evidence]', '[Relevant evidence]', 'Can the supplier make the required item correctly?'],
          ['Stock and lead time', '[Confirmed / pending]', '[Confirmed / pending]', 'Will stock and production fit the deadline?'],
          ['Pickup / shipment', '[Collection or delivery option]', '[Collection or delivery option]', 'Who coordinates the handoff?'],
          ['Delivery risk', '[Dependency / concern]', '[Dependency / concern]', 'What could cause a late or incomplete handoff?'],
          ['Recommendation / approval owner', '[Viable option]', '[Viable option]', 'Which choice requires a CEO / management decision?'],
        ],
      },
      {
        id: 'supplier-handoff',
        title: 'Production-release handoff checklist',
        description: 'An illustrative checklist reflecting my working method. These fictional prompts are not an original supplier order or proof that an identical standardized checklist was historically deployed.',
        columns: ['Release check', 'What to confirm', 'Decision or next owner'],
        rows: [
          ['Approved scope', 'Deliverable, quantity and production method match the agreed brief', 'Client / applicable management owner'],
          ['Current artwork', 'Correct dimensions, bleed and approved version are available', 'Designer revisions / final client approval'],
          ['Timing and stock', 'Required date, stock and feasible supplier lead time are checked', 'Supplier confirms feasibility'],
          ['Delivery instructions', 'Destination or collection arrangement is clear', 'Coordinator confirms handoff details'],
          ['Next checkpoint', 'Supplier confirmation and follow-up action are recorded', 'Named owner / agreed date'],
        ],
      },
    ],
  },
};
