import { base } from '../../coordination/defaults.js';

export const invoiceInvestigation = {
  ...base,
  id: 'invoice-investigation',
  storyType: 'case-study',
  title: 'Investigating an Invoice Discrepancy',
  year: '2025',
  collaboration: 'Project coordination · team delivery',
  summary: 'A client questioned similar invoices, and I traced them back to separate orders.',
  challenge: 'I needed to determine whether similar invoices came from duplicate charges or different orders.',
  approach: [
    'Reconstructed the relevant order history using project records and dates.',
    'Compared descriptions, quantities and deliverables, and prepared a written clarification distinguishing the disputed jobs.',
    'Coordinated with the office administrator responsible for invoices and outstanding-balance follow-up.',
  ],
  outcome: 'The administrator confirmed the disputed invoices related to different work and continued financial follow-up; payment recovery was not established.',
  tools: ['Order-history review', 'Record comparison', 'Written clarification', 'Administrative coordination'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Project example',
    lead: 'Similar products made separate jobs look like duplicate charges. I reconstructed the order details and prepared a clarification for the administrator handling financial follow-up.',
    facts: [
      { label: 'Period', value: '2025' },
      { label: 'Challenge', value: 'Apparent duplicate charges' },
      { label: 'My contribution', value: 'Order facts and clarification' },
      { label: 'Finance owner', value: 'Office administrator' },
    ],
    brief: 'A client questioned invoices for similar products. The orders had different dates, quantities and specifications, so the disputed work needed to be distinguished clearly.',
    responsibilities: [
      'Reconstructed the relevant project and order history.',
      'Compared dates, descriptions, quantities and deliverables.',
      'Provided a written clarification to support administrative follow-up.',
    ],
    constraints: [
      'Similar product descriptions could make separate jobs appear to overlap.',
      'The clarification needed to rely on the underlying order details.',
      'Accounting and payment follow-up remained with the office administrator.',
    ],
    actions: [
      { title: 'Reconstruct the timeline', body: 'I reviewed project records and dates to rebuild the relevant order history.' },
      { title: 'Compare the deliverables', body: 'I compared product descriptions, quantities and specifications to identify what distinguished the jobs.' },
      { title: 'Make the distinction clear', body: 'I prepared a written clarification explaining why the disputed invoices related to different work.' },
      { title: 'Support the finance owner', body: 'I coordinated with the office administrator, who confirmed the distinction and continued outstanding-balance follow-up.' },
    ],
    ownership: [
      { role: 'My contribution', body: 'Order-history review, comparison of deliverables and a written explanation of the project facts.' },
      { role: 'Administrative responsibility', body: 'The office administrator handled invoices, account statements and payment follow-up. I supported the clarification rather than independently handling accounting.' },
    ],
    result: 'I reconstructed the relevant order histories and clarified how similar-looking charges represented different jobs. The office administrator confirmed the disputed invoices related to different work and continued outstanding-payment follow-up.',
    resultNote: 'Recovery of the outstanding balance was not established in the sampled correspondence. Accounting and payment collection remained with the office administrator.',
    lessons: [
      'The dates, quantities, specifications and delivery details helped distinguish the work behind the similar invoices.',
      'The written clarification gave the office administrator the order facts for payment follow-up.',
    ],
    artifacts: [
      {
        id: 'order-invoice-match',
        title: 'Order-to-invoice matching sheet',
        description: 'Illustrative matching structure with dummy entries. It contains no real invoice numbers, prices or client records.',
        columns: ['Order date', 'Product / service', 'Scope distinction', 'Client question', 'Explanation', 'Finance owner / follow-up'],
        rows: [
          ['[Example date A]', '[Sample item]', '[Quantity / specification A]', '[Possible duplicate?]', '[Separate order requirement]', '[Administrator / next action]'],
          ['[Example date B]', '[Sample item]', '[Quantity / specification B]', '[Possible duplicate?]', '[Different date and scope]', '[Administrator / next action]'],
        ],
      },
    ],
  },
};
