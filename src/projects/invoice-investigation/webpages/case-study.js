import { base } from '../../coordination/defaults.js';

export const invoiceInvestigation = {
  ...base,
  id: 'invoice-investigation',
  storyType: 'case-study',
  title: 'Investigating an Invoice Discrepancy',
  year: '2025',
  collaboration: 'Project Coordination · Team Delivery',
  summary: 'I traced two similar invoices to separate orders and gave the office administrator a written comparison for payment follow-up.',
  challenge: 'Both invoices used similar descriptions. The administrator needed a clear link between each charge and the original order before following up on the outstanding balance.',
  approach: [
    'Matched the invoice dates to the project and order records.',
    'Compared descriptions, quantities and specifications, then wrote down how the two orders differed.',
    'Shared my findings with the office administrator, who handled invoices and payment follow-up.',
  ],
  outcome: 'The office administrator confirmed that the invoices covered different work and followed up on the outstanding balance. My written comparison linked each charge to its order.',
  tools: ['Order-History Review', 'Record Comparison', 'Written Clarification', 'Administrative Coordination'],
  featured: false,
  coordinationCaseStudy: {
    kind: 'Project Example',
    facts: [
      { label: 'Period', value: '2025' },
      { label: 'Scope', value: 'Two Invoices' },
      { label: 'Review', value: 'Order Reconciliation' },
      { label: 'Finance Owner', value: 'Office Administrator' },
    ],
    brief: 'In 2025, a client questioned whether two invoices for similar products covered the same work. I investigated the charges and prepared a written comparison for the office administrator.',
    actions: [
      { title: 'Invoice Reconciliation', body: 'I matched each invoice date to its project and order records to establish which job it covered.' },
      { title: 'Scope Verification', body: 'I compared the product descriptions, quantities and specifications side by side and documented the differences in the deliverables.' },
      { title: 'Finance Handoff', body: 'I gave the administrator a written comparison of the two orders so they could explain the charges to the client.' },
    ],
    ownership: [
      { role: 'Project Coordination', body: 'I verified the order details and documented the differences.' },
      { role: 'Office Administrator', body: 'Handled invoices, account statements and payment follow-up.' },
    ],
    resultNote: 'Final payment status remained unconfirmed. The office administrator handled accounting and payment follow-up.',
    resultTitle: 'Two Invoices Matched to Two Separate Orders',
    result: 'The office administrator confirmed that the invoices covered different work and followed up on the outstanding balance. My written comparison linked each charge to its order.',
    artifacts: [
      {
        id: 'order-invoice-match',
        title: 'Order-to-Invoice Matching Sheet',
        description: 'Illustrative matching structure with dummy entries. It contains no real invoice numbers, prices or client records.',
        columns: ['Order Date', 'Product / Service', 'Scope Distinction', 'Client Question', 'Explanation', 'Finance Owner / Follow-Up'],
        rows: [
          ['[Example Date A]', '[Sample Item]', '[Quantity / Specification A]', '[Possible Duplicate?]', '[Separate Order Requirement]', '[Administrator / Next Action]'],
          ['[Example Date B]', '[Sample Item]', '[Quantity / Specification B]', '[Possible Duplicate?]', '[Different Date and Scope]', '[Administrator / Next Action]'],
        ],
      },
    ],
  },
};
