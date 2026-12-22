// Public portfolio copy grounded in the owner's career record and uploaded work.
// Private source material and unresolved source questions stay outside this site.
import { identifyProject } from './projects/identify/webpages/project.js';
import { biwtaProject } from './projects/biwta/webpages/project.js';
import { convayProject } from './projects/convay/webpages/project.js';
import { signfyProject } from './projects/signfy/webpages/project.js';
import { ereturnProject } from './projects/ereturn/webpages/project.js';
import { qareProject } from './projects/qare/webpages/project.js';
import { odinProject } from './projects/odin/webpages/project.js';
import { quantiblyProject } from './projects/quantibly/webpages/project.js';
import { mideastFashionProject } from './projects/mideast-fashion/webpages/project.js';
import { dynamicInfotechProjects } from './projects/dynamic-infotech/index.js';
import { coordinationProjects } from './projects/coordination/index.js';

const storyMilestones = [
  {
    id: 'roots',
    label: 'Foundation',
    period: 'Bangladesh',
    title: 'From computer science to UX',
    body: 'Studying Computer Science & Engineering at North South University in Bangladesh taught me how to solve problems systematically. Working in UX taught me to understand the problems people face and propose solutions based on their needs.',
    skill: 'Requirements & listening',
    icon: 'code',
  },
  {
    id: 'canada',
    label: 'A new start',
    period: 'Canada · 2022',
    title: 'Studying in Canada',
    body: 'I moved to Canada in 2022 and studied Interactive Media Management at Centennial College and Project Management at Sir Sandford Fleming College. Both programs helped me get better at planning work and explaining it.',
    skill: 'Communication & planning',
    icon: 'plane',
  },
  {
    id: 'coordination',
    label: 'Coordination',
    period: 'October 2024–Today',
    title: 'Taking projects from request to delivery',
    body: 'In October 2024, I joined Identify BDA as a Project Coordinator. I work with clients and suppliers, track what’s due, and follow up when a job needs approval or a decision.',
    skill: 'Projects & operations',
    icon: 'checklist',
  },
];

export const aboutMe = {
  name: 'Molla Nazmus Saqib',
  position: 'Project & Operations Coordinator',
  company: 'Identify BDA',
  introduction: 'I’m Saqib. I’m from Bangladesh. I started in computer science and UX design, then moved into project coordination.',
  tagline: 'Bringing it all together.',
  motivation: 'I like finding out how things work. I learn best when I can try something myself.',
  handsOnLearning: {
    title: 'A hands-on detour',
    introduction: 'I spent two months learning auto repair at',
    organization: 'Fine Tuned Autos',
    url: 'https://finetunedautos.ca/',
  },
  storyTitle: 'How I got here',
  storyMilestones,
  story: storyMilestones.map(milestone => milestone.body),
};

export const chapters = [
  {
    eyebrow: '01 / STARTING IN UX',
    title: 'Ask what people need',
    body: 'At Synesis IT and iQuantile, I asked users and teams what they needed and used their answers to guide the design. I still start projects that way.',
    detail: 'Client conversations, requirements, and design reviews',
    tags: ['Requirements gathering', 'Client understanding', 'Working across teams'],
    place: 'Bangladesh',
    period: '2020–2022',
  },
  {
    eyebrow: '02 / WAREHOUSE WORKFLOWS',
    title: 'Design for the whole workflow',
    body: 'Designing ODIN at iStoreiSend in Malaysia showed me how warehouse teams share information and hand work over from one step to the next.',
    detail: 'Worked with business and technical teams',
    tags: ['Warehouse workflows', 'Team collaboration', 'Handoffs'],
    place: 'Malaysia',
    period: '2022–2023',
  },
  {
    eyebrow: '03 / STUDY AND FIELD WORK',
    title: 'Studying in Canada',
    body: 'I moved to Canada in 2022. I studied Interactive Media Management at Centennial College and Project Management at Fleming College while doing technical field work.',
    detail: 'Project planning in class and hands-on problem solving on site',
    tags: ['Project management', 'Technical field work', 'Customer communication'],
    place: 'Canada',
    period: '2022 onward',
  },
  {
    eyebrow: '04 / PROJECT COORDINATION',
    title: 'Keep projects moving',
    body: 'At Identify BDA, I find suppliers who can meet the client’s needs, track approvals and deadlines, and follow each job through production, delivery, and billing.',
    detail: 'Role: Project Coordinator · Identify BDA · October 2024–present.',
    tags: ['Project & operations coordination', 'Client & supplier communication', 'Delivery & follow-through'],
    place: 'Canada / Today',
    period: '2024–present',
  },
];

export const projects = [
  ...coordinationProjects,
  identifyProject,
  biwtaProject,
  convayProject,
  signfyProject,
  ereturnProject,
  qareProject,
  odinProject,
  quantiblyProject,
  mideastFashionProject,
  ...dynamicInfotechProjects,
];

export const innovibizExperience = {
  id: 'innovibiz',
  company: 'Innovibiz Inc.',
  label: 'Innovibiz Inc.',
  role: 'UX Designer',
  start: '2023-03',
  end: '2023-09',
  period: 'Mar 2023–Sep 2023',
  location: 'Toronto',
  employment: 'Part-time',
  headline: 'Design the storefront and admin tools',
  story: 'At Innovibiz Inc., a Toronto technology company, I helped redesign the Mid East Fashion storefront and admin panel. I worked with developers and QA to check the build against the approved designs.',
  highlights: [
    'Redesigned screens and workflows for the storefront and admin panel.',
    'Worked with developers as they built the approved designs.',
    'Reviewed the build with developers and QA and helped resolve differences from the designs.',
  ],
  projectIds: [mideastFashionProject.id],
};

export const experience = [
  {
    period: 'Oct 2024–present',
    title: 'Project Coordinator',
    company: 'Identify BDA · Canada',
    description: 'I work with clients, colleagues, and 20+ suppliers to take jobs from requirements and quotes through artwork approval, production, delivery, and billing follow-up.',
  },
  {
    period: 'Mar 2023–Present',
    title: 'Field Technician, Level 1',
    company: 'Dynamic Infotech · Canada',
    employment: 'Part-time',
    description: 'I confirm what customers need on site, install and support equipment, and troubleshoot issues.',
  },
  {
    period: innovibizExperience.period,
    title: innovibizExperience.role,
    company: `${innovibizExperience.company} · ${innovibizExperience.location}`,
    employment: innovibizExperience.employment,
    description: innovibizExperience.story,
  },
  {
    period: 'Jun 2022–Feb 2023',
    title: 'UX Designer',
    company: 'iStoreiSend · Malaysia',
    description: 'I designed warehouse and fulfillment interfaces and revised them with business and technical teams.',
  },
  {
    period: 'Dec 2021–May 2022',
    title: 'UX Designer',
    company: 'iQuantile · Bangladesh',
    description: 'I designed for Quantibly and Qare, using business requirements, user needs, and team feedback to guide my work.',
  },
  {
    period: 'Aug 2020–Nov 2021',
    title: 'UX Intern → UX Designer',
    company: 'Synesis IT · Bangladesh',
    description: 'I started as an intern and moved into UX design. I worked on public-service and business products, from research and requirements to wireframes, prototypes, and client reviews.',
  },
];

export const skills = [
  {
    title: 'Project planning & follow-up',
    description: 'Plan requests, approvals and deadlines.',
    items: ['Requirements gathering', 'Deadlines & approvals', 'Risk & dependency checks', 'Scope changes & issues'],
  },
  {
    title: 'Suppliers & orders',
    description: 'Compare suppliers and recommend options to management.',
    items: ['Finding suppliers', 'Comparing quotes', 'Pricing negotiation', 'Production & delivery'],
  },
  {
    title: 'Client & team updates',
    description: 'Keep stakeholders informed and follow up on decisions.',
    items: ['Client & supplier updates', 'Approvals & feedback', 'Meeting notes & next steps', 'Decision follow-up'],
  },
  {
    title: 'Reporting & invoice support',
    description: 'Track job records, reports and invoice follow-up.',
    items: ['Risk notes in Trello', 'Excel tracking & quotes', 'Order & invoice questions', 'Reporting & finance support'],
  },
];

export const professionalTools = [
  { title: 'Planning & tracking', context: 'Schedules, approvals and progress.', items: ['Trello', 'ClickUp', 'Microsoft Project', 'Miro'] },
  { title: 'Analysis & reporting', context: 'Quote comparison, reporting, research and presentations.', items: ['Microsoft Excel', 'Word', 'PowerPoint', 'Claude', 'Manus'] },
  { title: 'Communication & files', context: 'Updates, meeting notes and files.', items: ['Outlook', 'SharePoint', 'Google Drive'] },
  { title: 'Finance & design collaboration', context: 'Invoice follow-up and design review.', items: ['Wave', 'Canva', 'Figma', 'Adobe XD'] },
];

export const education = [
  { title: 'Project Management', school: 'Sir Sandford Fleming College', qualification: 'Ontario Graduate Certificate', year: '2024' },
  { title: 'Interactive Media Management', school: 'Centennial College', qualification: 'Ontario Graduate Certificate', year: '2023' },
  { title: 'Computer Science & Engineering', school: 'North South University', qualification: 'Bachelor of Science', year: '2019' },
];

export const ongoingLearning = {
  title: 'ITIL Version 5',
  provider: 'Global Skills Development Agency',
  status: 'In progress',
};

// This array determines the employer stop numbers and navigation order.
// Dates have month precision. Ended-role tenure counts listed calendar months;
// ongoing-role tenure counts elapsed months as of the current Toronto month.
export const careerStops = [
  {
    id: 'synesis',
    company: 'Synesis IT',
    label: 'Synesis IT',
    role: 'UX Intern → UX Designer',
    start: '2020-08',
    end: '2021-11',
    period: 'Aug 2020–Nov 2021',
    location: 'Dhaka, Bangladesh',
    employment: 'Internship → Full-time',
    headline: 'Start with what people need',
    story: 'At Synesis IT, I worked with government representatives, business analysts, designers, and developers. I wrote down what the products needed to do, presented prototypes, and helped technical teams act on feedback from usability reviews.',
    highlights: [
      'I interned from Aug–Oct 2020 and worked as a UX Designer from Nov 2020–Nov 2021.',
      'Turned client and software requirements into user flows, wireframes, and prototypes.',
      'Helped demo work to clients and revise designs after reviews.',
    ],
    projectIds: ['biwta', 'ereturn', 'convay'],
  },
  {
    id: 'iquantile',
    company: 'iQuantile',
    label: 'iQuantile',
    role: 'UX Designer',
    start: '2021-12',
    end: '2022-05',
    period: 'Dec 2021–May 2022',
    location: 'Dhaka, Bangladesh',
    employment: 'Full-time',
    headline: 'Use feedback to improve the design',
    story: 'At iQuantile, I designed for an organization-management tool and a healthcare initiative. I clarified what users and the business needed, brought people together to review the designs, and made revisions from their feedback.',
    highlights: [
      'Gathered and reviewed requirements from users and the business.',
      'Shared requirements and gathered feedback from internal teams.',
      'Built wireframes, prototypes, and interface components.',
    ],
    projectIds: ['quantibly', 'qare'],
  },
  {
    id: 'istoreisend',
    company: 'iStoreiSend',
    label: 'iStoreiSend',
    role: 'UX Designer',
    start: '2022-06',
    end: '2023-02',
    period: 'Jun 2022–Feb 2023',
    location: 'Malaysia',
    employment: 'Full-time',
    headline: 'Design around the warehouse workflow',
    story: 'At iStoreiSend, I designed prototypes for ODIN, an internal warehouse and fulfillment system. I gathered requirements and refined the designs with business and technical teams.',
    highlights: [
      'Asked teams what the work needed to do and why.',
      'Designed and reviewed the interface with business and technical colleagues.',
      'Collected feedback and coordinated design revisions.',
    ],
    projectIds: ['odin'],
  },
  innovibizExperience,
  {
    id: 'dynamic',
    company: 'Dynamic Infotech',
    label: 'Dynamic Infotech',
    role: 'Field Technician, Level 1',
    start: '2023-03',
    end: null,
    period: 'Mar 2023–Present',
    location: 'Canada',
    employment: 'Part-time · Overlapping roles',
    headline: 'Install, troubleshoot, and hand off',
    story: 'I confirm what the site needs and how to get access, then install or troubleshoot equipment. I document completed work, troubleshooting steps, and exceptions. I escalate unresolved issues to Level 2 support.',
    highlights: [
      'Help install computers, peripherals, network devices, point-of-sale systems, and connected equipment.',
      'Check requirements and site access with the customer’s contact.',
      'Record work and exceptions, then pass unresolved issues to Level 2 support.',
    ],
    projectIds: dynamicInfotechProjects.map(project => project.id),
  },
  {
    id: 'identify',
    company: 'Identify BDA',
    label: 'Identify BDA',
    role: 'Project Coordinator',
    start: '2024-10',
    end: null,
    period: 'Oct 2024–Present',
    location: 'Canada',
    employment: 'Full-time · Permanent',
    headline: 'Turn the plan into progress.',
    story: 'As a Project Coordinator, I clarify specifications, quantities and event deadlines, prepare regular, rush and custom quotes, and coordinate client design approvals. I compare vendor prices, capabilities, stock and lead times and select the vendor based on their commitment to the order. I discuss trade-offs with management and escalate commercial decisions when needed. I move each Trello card through seven lists as work progresses, record risks in card descriptions, and use Excel to track work and compare quotes. I follow up on production, arrange pickup or delivery, check supplier invoices and keep records ready for the accounts team, which owns invoicing and payment administration.',
    highlights: [
      'Clarify client requirements, quantities, artwork, timing and acceptance needs; coordinate designer revisions and obtain final client approval before releasing work to suppliers.',
      'Compare supplier quotations, capabilities, stock and lead times. Negotiate pricing, confirm delivery commitments, and select the vendor, bringing commercial trade-offs to management when needed.',
      'Track seven Trello workflow lists and use labels for missing information, rush orders and delivery status. Record risk concerns in card descriptions and coordinate mitigation or escalation with suppliers and management.',
      'Confirm pickup or delivery with clients, keep sell price, delivery charges and quantities ready for accounts, check supplier invoices for discrepancies, and follow up with clients on outstanding payments.',
    ],
    projectIds: ['human-appeal-ris25-promotion', 'multi-city-event', 'invoice-investigation', 'supplier-coordination', 'change-coordination', 'identify'],
  },
];

// The Home infographic, Reading View and static fallback share this workflow data.
export const workflow = {
  heading: 'How I run a job',
  intro: 'I take client orders from the first quote request to final payment. I confirm what the client needs and the real deadline, compare vendor quotes, send options, manage production and delivery, and track every job on one Trello board. A card only moves forward when its risks are cleared.',
  previousOverview: 'At Identify BDA, I coordinate marketing, promotional and print jobs, from client requests through delivery and invoicing follow-up. I clarify product specifications, quantities and event deadlines, prepare regular, rush and custom quotes, and negotiate costs and production timelines with local and overseas vendors. I coordinate design work and client approvals, select suppliers, and arrange pickup, courier or local same-day delivery. I track every stage and risk in Trello, verify supplier invoices, and keep job details ready for the accounts team.',
  stats: [
    { id: 'clients', value: '25+', label: 'Clients supported', detail: 'Identify BDA' },
    { id: 'suppliers', value: '20+', label: 'Suppliers coordinated', detail: 'Canada and abroad' },
    { id: 'projects', value: '6–10', label: 'Projects delivered per month', detail: 'Identify BDA' },
    { id: 'countries', value: '3', label: 'Countries in my journey', detail: 'Bangladesh, Malaysia and Canada' },
  ],
  stages: [
    {
      id: 'hold', short: 'Quoted', name: 'Hold / Quoted',
      summary: 'Clarify the request, compare vendor quotes and send pricing options.',
      riskSummary: 'Confirm missing details and the real event date.',
      what: 'I clarify the quantity, size and deadline, compare vendor quotes and negotiate, then send the client options with pickup or delivery prices. Design estimates are included when needed.',
      guard: 'Details missing? I ask. Timeline too short? I call the client for the event date, so I know exactly how many days I have.',
      who: 'Client chooses an option',
      rush: {
        summary: 'Confirm the event date and quote the rush charge separately.',
        riskSummary: 'Verify the exact deadline before committing.',
        what: 'Same steps, plus a call to confirm the event date. The rush charge is shown separately in the quote.',
        guard: 'The exact date is known, so I know how many days the vendor has.',
      },
    },
    {
      id: 'processing', short: 'Order', name: 'Order processing',
      summary: 'Reconfirm vendor timing and coordinate design approval.',
      riskSummary: 'Secure a realistic timeline and artwork approval.',
      what: 'After approval I negotiate again so the vendor can meet the date. If design is needed, I brief the designer and take the client’s feedback back until they approve.',
      guard: 'A second negotiation on timing. Design is approved before production starts.',
      who: 'Client approves the quote and design',
      rush: {
        summary: 'Reconfirm timing and arrange local same-day delivery.',
        riskSummary: 'Match the delivery method to the remaining time.',
        what: 'After approval I negotiate again for timing. I avoid slow courier delivery and plan local same-day delivery instead.',
        guard: 'Delivery is chosen by the deadline: courier or local same-day.',
      },
    },
    {
      id: 'production', short: 'Production', name: 'Production',
      summary: 'Choose the vendor and send the job for production.',
      riskSummary: 'Verify the vendor’s price and deadline commitment.',
      what: 'I choose the vendor on price and on their commitment to the deadline, then send them the job.',
      guard: 'The vendor is chosen on their date commitment, not on price alone.',
      who: 'Vendor produces',
    },
    {
      id: 'finishing', short: 'Finishing', name: 'Finishing',
      summary: 'Follow up on finishing and update Trello.',
      riskSummary: 'Check progress and flag delays early.',
      what: 'I follow up by email, call or the vendor portal, and keep the Trello card current while the job is almost done.',
      guard: 'Status is checked until the job is complete, so there are no surprises.',
      who: 'Vendor finishes',
    },
    {
      id: 'delivery', short: 'Ready', name: 'Ready for delivery or pickup',
      summary: 'Send pickup, delivery or tracking details once ready.',
      riskSummary: 'Confirm completion before notifying the client.',
      what: 'Once the vendor confirms the job is complete, I email the client the pickup details, the delivery time or the tracking numbers.',
      guard: 'I only tell the client after the vendor confirms the job is complete.',
      who: 'Client picks up or receives',
      rush: {
        summary: 'Send pickup details or the same-day delivery time.',
        what: 'Once the vendor confirms it is complete, I email the pickup details or the same-day delivery time.',
        guard: 'Same rule: I tell the client only when the job is complete.',
      },
    },
    {
      id: 'invoicing', short: 'Invoice', name: 'Invoicing',
      summary: 'Complete the Trello card and verify supplier invoices.',
      riskSummary: 'Clear missing details and resolve price discrepancies.',
      what: 'I complete the card (quantity, vendor, cost, sell price, delivery) and check the supplier’s invoice against the quote.',
      guard: 'The Missing info label blocks invoicing. Price differences go to the vendor, with accounts.',
      who: 'Accounts sends the invoice',
    },
    {
      id: 'payable', short: 'Payment', name: 'Payment follow-up',
      summary: 'Follow up with clients on outstanding payments.',
      riskSummary: 'Track open payments until cleared.',
      what: 'Accounts manages payments. I email clients to clear what is still owed.',
      guard: 'Open payments are followed up until they are cleared.',
      who: 'Accounts and I follow up',
    },
  ],
  fields: [
    { id: 'quantity', name: 'Quantity', filledAt: 0 },
    { id: 'size', name: 'Size', filledAt: 0 },
    { id: 'deadline', name: 'Deadline', filledAt: 0 },
    { id: 'sell-price', name: 'Sell price', filledAt: 1 },
    { id: 'vendor', name: 'Vendor', filledAt: 2 },
    { id: 'cost', name: 'Cost', filledAt: 2 },
    { id: 'delivery-by', name: 'Delivery by', filledAt: 4 },
  ],
  labels: [
    { id: 'missing', name: 'Missing info', from: 0, until: 3 },
    { id: 'rush', name: 'Rush / Urgent', from: 0, rushOnly: true },
    { id: 'shipping', name: 'Shipping', from: 4 },
    { id: 'invoiced', name: 'Invoiced', from: 5 },
  ],
  footnote: 'Illustrative job. Other labels I use: Design, Pick-up details sent. Accounts can invoice at any stage once the sell price, delivery charge (if any) and quantity are on the card, unless the Missing info label is on. Trello column for the last stage: Accounts Payable.',
  currentlyBuilding: ['Advanced Excel', 'Process mapping', 'Power BI'],
  ui: {
    stage: 'Stage', of: 'of', what: 'What I do', guard: 'Risk guard', who: 'Who acts',
    jobCard: 'Job card', cardFields: 'Trello card fields', cardDetails: 'Trello card details', labels: 'Trello labels',
    readMore: 'Read more', showLess: 'Show less',
    filled: 'filled', missing: 'not filled yet', stages: 'Workflow stages',
    mode: 'Job type', regular: 'Regular job', rush: 'Rush job',
    play: 'Play', pause: 'Pause', previous: 'Previous', next: 'Next', replay: 'Replay',
    progress: 'Workflow progress',
    issuesHeading: 'When things go wrong (6 situations)',
    templatesHeading: 'Templates and tools I use (illustrative previews)',
    templateIntro: 'Illustrative previews with fictional sample values, based on my coordination methods.',
  },
  reference: {
    heading: 'Coordination reference',
    quoteHeading: 'How I handle a quote request',
    quoteStart: 'Clarify requirements',
    quoteDetails: 'Quantity, size, item specifications, deadline and actual event date.',
    quoteNote: 'Design required? Include an estimate for design work in the quote.',
    riskHeading: 'Risk controls in Trello',
    riskNote: 'I record risk concerns in Trello card descriptions and work through options with suppliers or management.',
    riskDescription: 'I keep the job card current and use labels so the team can see priorities, delivery status and billing readiness.',
    cardHeading: 'Information on each card',
    boardChecks: 'Risk checks at each stage',
    checks: ['Confirm the event deadline', 'Verify vendor commitment', 'Choose a delivery method that meets the deadline'],
    invoiceHeading: 'Invoicing can happen at any stage',
    invoiceRule: 'Accounts can invoice when quantity, sell price and applicable delivery charges are complete and the Missing info label is cleared.',
    detailsHeading: 'Detailed process and handoffs',
    actionHeading: 'What I do',
    watchHeading: 'What I watch',
    handoffHeading: 'Next handoff',
    routes: [
      {
        id: 'regular', label: 'Regular order',
        steps: ['Confirm quantity, size and deadline', 'Quote pickup and delivery options with prices'],
      },
      {
        id: 'rush', label: 'Rush order',
        steps: ['Confirm the event date and days available', 'Arrange vendor rush options and list rush charges separately', 'Use local same-day delivery when courier transit is too long'],
      },
      {
        id: 'custom', label: 'Custom order',
        steps: ['Compare vendor quotes and negotiate pricing', 'Add markup, delivery details and estimated finish time', 'Apply rush production and local delivery options to rush custom orders'],
      },
    ],
    cardFields: ['Quantity', 'Size', 'Vendor name', 'Item model', 'Deadline', 'Cost', 'Sell price', 'Delivery charge (if applicable)', 'Delivery by / partner'],
    cardLabels: [
      { id: 'missing', name: 'Missing info', description: 'Hold invoicing until required details are complete.' },
      { id: 'rush', name: 'Rush/Urgent', description: 'Prioritize a tight deadline.' },
      { id: 'shipping', name: 'Shipping', description: 'Plan delivery to the customer.' },
      { id: 'pickup', name: 'Pick Up details sent', description: 'Pickup instructions have reached the client.' },
      { id: 'design', name: 'Design', description: 'Our team is coordinating design work.' },
      { id: 'invoiced', name: 'Invoiced', description: 'The client invoice has been sent.' },
    ],
    stages: [
      {
        id: 'hold', label: 'Hold / Quoted', summary: 'Clarify and quote',
        action: [
          'Ask about missing quantities, sizes and specifications. Confirm the deadline first, and call the client to establish the event date when time is short.',
          'For custom orders, request and compare vendor quotes, negotiate better pricing, add our markup, and provide an estimated finish time.',
          'Send quote options with pickup and delivery pricing. Show rush charges separately and estimate design costs when needed.',
        ],
        watch: ['Missing information, the exact event deadline, vendor lead time and delivery cost.', 'A quote that matches the requested item, quantities and scope.'],
        handoff: 'The client approves the quote before I move the card to Order Processing.',
      },
      {
        id: 'processing', label: 'Order Processing', summary: 'Confirm the plan',
        action: [
          'Move the approved quote card and negotiate with vendors again to confirm they can meet the timeline.',
          'For tight deadlines, arrange rush production and use a local same-day delivery partner if courier transit would take too long.',
          'With enough lead time, consider overseas vendors or lower-cost, longer-production options.',
          'When design work is needed, brief the designer, share designs with the client and coordinate revisions until the client approves.',
        ],
        watch: ['Vendor commitment and actual delivery time.', 'Artwork approvals, revisions and any changes to cost or scope.'],
        handoff: 'Confirm the final requirements, artwork and delivery plan before releasing the order.',
      },
      {
        id: 'production', label: 'Production', summary: 'Release the order',
        action: [
          'Compare vendor options and their commitments. Select the vendor that can deliver the agreed order.',
          'Send the job for execution with the approved specifications and artwork.',
          'Move the Trello card to Production and keep vendor, cost, deadline and order details updated.',
        ],
        watch: ['Vendor commitment to the timeline and agreed pricing.', 'Correct item, quantity, specifications and approved artwork.'],
        handoff: 'The selected vendor executes the job. I monitor its progress.',
      },
      {
        id: 'finishing', label: 'Finishing', summary: 'Track status and touch-ups',
        action: [
          'Follow up by email or phone, or check the vendor’s internal portal for the latest status.',
          'When the order is partly completed or nearly ready, follow up on outstanding finishing work or touch-ups.',
          'Update the Trello card with the current status and expected completion.',
        ],
        watch: ['Remaining corrections, finishing delays and any change to the expected ready time.'],
        handoff: 'Confirm the job is complete before moving it to Ready for delivery/Pick up.',
      },
      {
        id: 'delivery', label: 'Ready for delivery/Pick up', summary: 'Confirm the handoff',
        action: [
          'Confirm the order is complete with the vendor or through the internal portal and email the client that it is ready.',
          'Send pickup details, an expected local delivery time, or courier tracking numbers based on the agreed delivery method.',
          'Update the relevant Trello labels and follow up on delivery to the client.',
        ],
        watch: ['Readiness confirmation, pickup instructions, delivery deadline and tracking.'],
        handoff: 'Once the job is delivered, move the card to Invoicing.',
      },
      {
        id: 'invoicing', label: 'Invoicing', summary: 'Verify billing details',
        action: [
          'Keep the quantity, sell price and delivery charge (when applicable) current on the Trello card.',
          'Accounts can issue a client invoice at any stage when the required billing information is complete and the Missing info label is cleared.',
          'Check supplier invoices against the agreed prices. Report discrepancies to the vendor and involve the accounts team.',
        ],
        watch: ['Missing billing information, quoted versus invoiced prices and whether the client invoice has been sent.'],
        handoff: 'Accounts issues the invoice. I maintain accurate job details and follow up on supplier discrepancies.',
      },
      {
        id: 'payable', label: 'Accounts Payable', summary: 'Follow up on payment',
        action: [
          'Accounts manages payments and accounting.',
          'I send follow-up emails to clients to clear outstanding payments.',
        ],
        watch: ['Outstanding payments and any invoice questions that require follow-up.'],
        handoff: 'Accounts manages payment processing and collection, with client follow-up support from me.',
      },
    ],
  },
  issues: [
    {
      id: 'order-change', label: 'Client changes the order',
      action: 'I confirm the new requirements, compare the effect on cost and timing, update the quote and supplier instructions, and follow up on the revised approval.',
      decision: 'I coordinate revised pricing and production with the vendor, and the client approves the revised scope.',
    },
    {
      id: 'vendor-error', label: 'A vendor makes an error',
      action: 'I gather evidence, check the original order and confirm what needs correcting. I discuss a correction or reprint with the supplier and keep the client informed of the impact.',
      decision: 'The supplier handles corrective work while I coordinate the revised timing and communicate updates.',
    },
    {
      id: 'deadline', label: 'Deadline at risk',
      action: 'I confirm the client’s event date, flag the risk on the Trello card, negotiate rush production and check local same-day delivery if courier transit is too long.',
      decision: 'I compare the options and explain any rush or delivery charges. The client approves changes to the quote or timing.',
    },
    {
      id: 'price-change', label: 'A vendor raises the price',
      action: 'I compare the revised price with the existing quote, ask what has changed, and check other supplier options or negotiate better terms where appropriate.',
      decision: 'I negotiate with the vendor and communicate any revised quote to the client for approval.',
    },
    {
      id: 'unavailable', label: 'An item is unavailable',
      action: 'I confirm stock and lead time, look for suitable alternatives with current specifications, and compare the delivery and pricing implications.',
      decision: 'I compare suitable vendors and the client approves any change to the product or scope.',
    },
    {
      id: 'invoice', label: 'An invoice does not match',
      action: 'I trace the invoice to the relevant order and estimate, then compare dates, quantities and specifications. I write up the differences for accounts.',
      decision: 'I report the discrepancy to the vendor and involve our accounts team.',
    },
  ],
  templates: [
    {
      id: 'trello', title: 'Trello',
      description: 'I track progress, risks and the next action in the job card.',
      preview: `<div class="work-preview-card"><strong>Sample job · Promotional items</strong><span class="work-preview-status">Awaiting artwork approval</span><dl><div><dt>Concern</dt><dd>Stock still pending</dd></div><div><dt>Next action</dt><dd>Confirm stock and artwork</dd></div></dl></div>`,
    },
    {
      id: 'excel', title: 'Excel delivery log',
      description: 'I keep production readiness, collection and final receipt separate.',
      preview: `<table class="work-preview-table"><caption>Sample order log</caption><thead><tr><th scope="col">Job</th><th scope="col">Ready</th><th scope="col">Pickup</th><th scope="col">Receipt</th></tr></thead><tbody><tr><th scope="row">A01</th><td>Yes</td><td>Pending</td><td>Pending</td></tr><tr><th scope="row">A02</th><td>Yes</td><td>Yes</td><td>Pending</td></tr></tbody></table>`,
    },
    {
      id: 'wave', title: 'Wave',
      description: 'I compare invoice details with estimates and help accounts follow up.',
      preview: `<dl class="work-preview-lines"><div><dt>Sample estimate</dt><dd>$800</dd></div><div><dt>Supplier invoice</dt><dd>$850</dd></div><div><dt>Difference</dt><dd>$50</dd></div><div><dt>Next action</dt><dd>Clarify with accounts</dd></div></dl>`,
    },
    {
      id: 'quote', title: 'Quote template',
      description: 'I quote quantities, specifications, delivery options and estimated finish time, with rush or design charges shown where applicable.',
      preview: `<div class="work-preview-card"><strong>Sample quotation</strong><dl><div><dt>Item / qty.</dt><dd>Promotional items / 100</dd></div><div><dt>Unit price</dt><dd>$4.50</dd></div><div><dt>Quoted total</dt><dd>$450</dd></div></dl></div>`,
    },
    {
      id: 'artwork', title: 'Artwork setup guide',
      description: 'I confirm the current approved artwork before sending it for production.',
      preview: `<div class="work-preview-card"><strong>Sample artwork · Version 2</strong><ul class="work-preview-checklist"><li><span aria-hidden="true">✓</span>Dimensions and bleed checked</li><li><span aria-hidden="true">✓</span>Quantity confirmed</li><li><span aria-hidden="true">○</span>Client approval pending</li></ul></div>`,
    },
    {
      id: 'email', title: 'Email templates',
      description: 'I ask for clear timing and confirmation when the next handoff is due.',
      preview: `<div class="work-preview-email"><strong>Subject — Sample job / readiness</strong><p>Could you confirm when the order will be ready for collection and flag any changes that could affect pickup?</p></div>`,
    },
  ],
};

export const professionalSummary = {
  headline: 'Project & Operations Coordinator',
  body: workflow.intro,
  background: 'My background includes UX design, on-site technical support and project management training.',
  qualifications: [
    'Bachelor of Science in Computer Science & Engineering · North South University · 2019',
    'Ontario Graduate Certificate in Project Management · Sir Sandford Fleming College · 2024',
    'Ontario Graduate Certificate in Interactive Media Management · Centennial College · 2023',
  ],
};

export function formatTenure(start, end, asOfDate = new Date()) {
  const monthIndex = value => {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) throw new TypeError('Expected a YYYY-MM date');
    const [year, month] = value.split('-').map(Number);
    return year * 12 + month - 1;
  };
  let lastMonth;
  if (end) {
    lastMonth = monthIndex(end);
  } else {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Toronto', year: 'numeric', month: '2-digit',
    }).formatToParts(asOfDate);
    const year = parts.find(part => part.type === 'year').value;
    const month = parts.find(part => part.type === 'month').value;
    lastMonth = monthIndex(`${year}-${month}`);
  }
  const months = Math.max(0, lastMonth - monthIndex(start) + (end ? 1 : 0));
  if (!months) return 'Less than 1 mo';
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  return [years ? `${years} ${years === 1 ? 'yr' : 'yrs'}` : '', remainder ? `${remainder} ${remainder === 1 ? 'mo' : 'mos'}` : ''].filter(Boolean).join(' ');
}
