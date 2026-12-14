import { base } from '../../coordination/defaults.js';

export const invoiceInvestigation = {
  ...base,
  id: 'invoice-investigation',
  storyType: 'case-study',
  title: 'Investigating an Invoice Discrepancy',
  year: '2025',
  collaboration: 'Project coordination · team delivery',
  summary: 'When a client questioned two similar invoices, I traced each charge to its order and gave the office administrator the facts for payment follow-up.',
  challenge: 'The client needed to know whether two similar invoices covered the same order.',
  approach: [
    'Matched the invoice dates to the project and order records.',
    'Compared descriptions, quantities and specifications, then wrote down how the two orders differed.',
    'Shared my findings with the office administrator, who handled invoices and payment follow-up.',
  ],
  outcome: 'The office administrator confirmed that the invoices covered different work and followed up on the outstanding balance. Final payment status was still unconfirmed.',
  tools: ['Order-history review', 'Record comparison', 'Written clarification', 'Administrative coordination'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Project example',
    facts: [
      { label: 'Period', value: '2025' },
      { label: 'Challenge', value: 'Apparent duplicate charges' },
      { label: 'My contribution', value: 'Order facts and clarification' },
      { label: 'Finance owner', value: 'Office administrator' },
    ],
    brief: 'A client asked if two invoices for similar products were duplicates. I checked the original order records to see what each invoice covered, then wrote an explanation the office administrator could use for payment follow-up.',
    responsibilities: [
      'Traced each invoice to the original project and order records.',
      'Compared dates, descriptions, quantities and deliverables.',
      'Gave the office administrator a written comparison for payment follow-up.',
    ],
    constraints: [
      'Similar product descriptions could make separate jobs appear to overlap.',
      'The clarification needed to rely on the underlying order details.',
      'Accounting and payment follow-up remained with the office administrator.',
    ],
    actionsTitle: 'How I traced the two invoices',
    actions: [
      { title: 'Traced each invoice to its order', body: 'I checked the dates and project records to see which order each invoice belonged to.' },
      { title: 'Checked where the orders differed', body: 'I lined up the product descriptions, quantities and specifications for the two orders.' },
      { title: 'Wrote up the findings', body: 'I wrote a comparison showing what each invoice covered and why the charges were for separate jobs.' },
      { title: 'Handed the findings to the administrator', body: 'I shared the comparison with the office administrator. They confirmed that the invoices covered different work and followed up on the outstanding balance.' },
    ],
    ownership: [
      { role: 'My contribution', body: 'I reviewed the orders, compared what each covered and wrote the clarification.' },
      { role: 'Administrative responsibility', body: 'The office administrator handled invoices, account statements and payment follow-up.' },
    ],
    resultTitle: 'What the invoice review confirmed',
    result: 'The office administrator confirmed that the invoices covered different work and followed up on the outstanding balance.',
    resultNote: 'Final payment status was still unconfirmed. The office administrator handled accounting and payment follow-up.',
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
