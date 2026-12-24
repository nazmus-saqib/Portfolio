import { base } from '../../coordination/defaults.js';

export const invoiceInvestigation = {
  ...base,
  id: 'invoice-investigation',
  storyType: 'case-study',
  title: 'Investigating an Invoice Discrepancy',
  year: '2025',
  collaboration: 'Project coordination · team delivery',
  summary: 'I traced two similar invoices to separate orders and gave the office administrator a written comparison for payment follow-up.',
  challenge: 'Both invoices used similar descriptions. The administrator needed a clear link between each charge and the original order before following up on the outstanding balance.',
  approach: [
    'Matched the invoice dates to the project and order records.',
    'Compared descriptions, quantities and specifications, then wrote down how the two orders differed.',
    'Shared my findings with the office administrator, who handled invoices and payment follow-up.',
  ],
  outcome: 'The office administrator confirmed that the invoices covered different work and followed up on the outstanding balance. My written comparison linked each charge to its order.',
  tools: ['Order-history review', 'Record comparison', 'Written clarification', 'Administrative coordination'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Project example',
    facts: [
      { label: 'Period', value: '2025' },
      { label: 'Scope', value: 'Two invoices' },
      { label: 'Review', value: 'Order reconciliation' },
      { label: 'Finance owner', value: 'Office administrator' },
    ],
    brief: 'In 2025, a client questioned whether two invoices for similar products covered the same work. I investigated the charges and prepared a written comparison for the office administrator.',
    actions: [
      { title: 'Invoice reconciliation', body: 'I matched each invoice date to its project and order records to establish which job it covered.' },
      { title: 'Scope verification', body: 'I compared the product descriptions, quantities and specifications side by side and documented the differences in the deliverables.' },
      { title: 'Finance handoff', body: 'I gave the administrator a written comparison of the two orders so they could explain the charges to the client.' },
    ],
    ownership: [
      { role: 'Project coordination', body: 'I verified the order details and documented the differences.' },
      { role: 'Office administrator', body: 'Handled invoices, account statements and payment follow-up.' },
    ],
    resultNote: 'Final payment status remained unconfirmed. The office administrator handled accounting and payment follow-up.',
    resultTitle: 'Two invoices matched to two separate orders',
    result: 'The office administrator confirmed that the invoices covered different work and followed up on the outstanding balance. My written comparison linked each charge to its order.',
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
