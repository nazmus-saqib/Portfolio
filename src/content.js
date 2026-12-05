// Public portfolio copy grounded in the owner's career record and uploaded work.
// Private source material and unresolved source questions stay outside this site.
import { synesisCaseStudies } from './synesis-case-studies.js';
import { signfyCaseStudy } from './case-studies/signfy.js';
import { mideastFashionProject } from './case-studies/mideast-fashion.js';
import { dynamicInfotechProjects } from './case-studies/dynamic-infotech.js';
import { coordinationProjects } from './coordination-case-studies.js';

const storyMilestones = [
  {
    id: 'roots',
    label: 'Foundation',
    period: 'Bangladesh',
    title: 'From computer science to UX',
    body: 'I studied Computer Science & Engineering at North South University in Bangladesh. In UX, I learned to ask better questions and turn the answers into something a team could build.',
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
  introduction: 'I’m Saqib. I’m from Bangladesh and now live in Ontario, Canada. I started in computer science and UX design, then moved into project coordination.',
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
  {
    id: 'identify',
    storyType: 'overview',
    title: 'From request to delivery',
    category: 'operations',
    year: '2024–present',
    company: 'Identify BDA · Canada',
    collaboration: 'Role overview',
    summary: 'Keeping client requirements, vendors, approvals, production, delivery and billing follow-up connected.',
    role: 'Project Coordinator',
    challenge: 'Keep changing requirements, supplier options, approvals, deadlines, and delivery details aligned as projects move between clients, internal colleagues, and production partners.',
    approach: [
      'Confirm client requirements, quantities, specifications, deadlines, artwork needs and who approves the work.',
      'When artwork is needed, brief designers, gather client feedback, coordinate revisions and secure final client approval before production while vendor sourcing continues.',
      'Compare quotations from 20+ external vendors in Canada and internationally for cost, quality, capability, stock and lead times. Negotiate options, prepare quotations using established pricing rules and recommend commercial options to the CEO; management retains applicable commercial decisions.',
      'Once required client approvals and specifications are confirmed, issue current supplier instructions and track execution in Trello and Excel. Record relevant risk notes in Trello card descriptions and discuss supplier or scheduling concerns with the CEO or suppliers when needed.',
      'Gather evidence of quantity, artwork, supply or delivery issues. Check corrections, reprints, rush options or revised schedules and keep clients informed of cost and timing implications.',
      'Follow up on supplier readiness, pickup or shipment and final receipt as separate checkpoints. Check order and invoice facts with suppliers and the colleagues responsible for finance, clarify discrepancies and track payment-related follow-up in Wave.',
      'Communicate project status and outstanding decisions, arrange meetings, record notes and action items, and contribute to periodic sales reports and management presentations.',
      'Keep client, quotation, artwork and project records current, supported by reusable templates, setup guidance and preferred-supplier references.',
    ],
    workingControls: {
      heading: 'How I prevent avoidable rework',
      note: 'Recurring controls and working practices; not a measured before/after process-improvement project.',
      items: [
        'Confirm specifications, dimensions and artwork version before production release.',
        'Check quantities, stock, supplier capability and lead time before confirming a plan.',
        'Confirm the approval owner and record material changes.',
        'Follow up on supplier readiness before delivery milestones.',
        'Keep supplier-ready, collection and final receipt as separate checkpoints.',
        'Keep order facts and destination instructions available for supplier handoffs and invoice clarification.',
      ],
    },
    outcome: 'Supported 25+ clients, including approximately 15 repeat clients, through ongoing coordination from initial request to production, delivery, and billing follow-up.',
    tools: ['Trello', 'Microsoft Excel', 'Wave', 'Email & phone'],
    image: null,
    accent: '#EAF6FD',
    featured: true,
  },
  {
    id: 'biwta',
    richCaseStudy: synesisCaseStudies.biwta,
    title: 'BIWTA',
    category: 'Public service · UX / UI',
    year: '2020–2021',
    company: 'Synesis IT · Bangladesh',
    collaboration: 'Individual project',
    summary: 'Four connected portal designs for passengers, ticketing agents, vessel authorities, and vessel owners.',
    role: 'UX / UI design',
    challenge: 'Translate a multi-role ticketing service into clear journeys, with different needs for passengers, agents, vessel owners, and the authority.',
    approach: [
      'Reviewed the software requirements and translated user and client needs into personas and user stories.',
      'Visited a launch terminal to understand accommodation and physical ticketing, then designed booking and role-specific portal flows.',
      'Prepared the prototype for client demonstration, including vessel timetable requests and review screens.',
    ],
    outcome: 'A connected set of Adobe XD prototypes across the ticketing and administration experience, presented to the client.',
    tools: ['Adobe XD', 'User flows', 'Wireframing', 'Prototyping'],
    image: '/projects/biwta.webp',
    accent: '#EAF6FD',
    featured: false,
    gallery: [
      { src: '/projects/biwta.webp', alt: 'BIWTA passenger ticketing landing-page prototype' },
      { src: '/projects/biwta-agent.webp', alt: 'Agent ticket-purchase interface with vessel search results' },
      { src: '/projects/biwta-owner.webp', alt: 'Vessel-owner view of available launch services' },
      { src: '/projects/biwta-authority.webp', alt: 'Vessel timetable submission form' },
      { src: '/projects/biwta-admin.webp', alt: 'BIWTA administration timetable request list' },
    ],
  },
  {
    id: 'convay',
    title: 'Convay',
    category: 'Collaboration software · UX / UI',
    year: '2020–2021',
    company: 'Synesis IT · Bangladesh',
    collaboration: 'Team project',
    summary: 'Design work for a video-conferencing platform with meetings, rooms, teams, and admin tools.',
    role: 'UX designer within the product team',
    challenge: 'Make meeting and admin features easier for users and organization teams to understand.',
    approach: [
      'Reviewed the software requirements to understand the product, its users, and the business goals.',
      'Helped with personas, user stories, competitive and SWOT analysis, sitemaps, wireframes, and prototypes.',
      'Designed some website and desktop app screens and helped with user testing.',
    ],
    outcome: 'Our team’s prototypes covered the dashboard, rooms, roles, users, subscriptions, and billing.',
    tools: ['Adobe XD', 'Competitive analysis', 'Wireframing', 'Prototyping'],
    image: '/projects/convay.webp',
    accent: '#EAF6FD',
    featured: false,
  },
  {
    id: 'signfy',
    richCaseStudy: signfyCaseStudy,
    title: 'Signfy',
    category: 'Accessibility · Academic concept',
    year: '2023',
    company: 'Centennial College · Canada',
    collaboration: 'Final academic project',
    summary: 'A mobile app concept for conversations between people who use sign language and people who don’t.',
    role: 'Product concept, UX research & planning',
    challenge: 'Explore a two-way communication concept that brings sign language, speech, and text into a shared conversation.',
    approach: [
      'Framed the communication problem and potential audience, supported by reported survey findings.',
      'Developed a Figma prototype and presentation around translation, communication, and learning concepts.',
      'Extended the concept into a project plan with delivery phases, risks, a proposed budget, and a measurement framework.',
    ],
    outcome: 'An academic concept and prototype with a supporting product and delivery proposal. The work explores translation features; it does not represent a deployed or technically validated translation engine.',
    tools: ['Figma', 'User research', 'Project planning', 'Product strategy'],
    image: '/projects/signfy.webp',
    accent: '#EAF6FD',
    featured: false,
  },
  {
    id: 'ereturn',
    richCaseStudy: synesisCaseStudies.ereturn,
    title: 'eReturn',
    category: 'Government service · UX / UI',
    year: '2020–2021',
    company: 'Synesis IT · National Board of Revenue, Bangladesh',
    collaboration: 'Team project',
    summary: 'Forms and filing steps designed to make online income-tax returns easier to follow.',
    role: 'UX designer within the project team',
    challenge: 'Translate a detailed tax-filing process into usable forms, steps, and account journeys for taxpayers.',
    approach: [
      'Met with the client to gather requirements and understand the scope, challenges, and possible solutions.',
      'Contributed UX research, wireframes, prototypes, and usability-testing work.',
      'Supported the client demonstration and delivery of the design work.',
    ],
    outcome: 'A comprehensive team prototype covering registration, taxpayer profiles, income reporting, assets and liabilities, rebates, expenditure, and tax/payment flows.',
    tools: ['Adobe XD', 'Requirements gathering', 'Wireframing', 'Usability testing'],
    image: '/projects/ereturn.webp',
    accent: '#EAF6FD',
    featured: false,
  },
  {
    id: 'qare',
    title: 'Qare',
    category: 'Healthcare · Landing-page design',
    year: '2021–2022',
    company: 'iQuantile · Bangladesh',
    collaboration: 'Design work at iQuantile',
    summary: 'A landing page introducing Qare’s healthcare platform, products, and pilot program.',
    role: 'Landing-page design',
    challenge: 'Help doctors, patients, and pharmacies learn about Qare and sign up for the pilot.',
    approach: [
      'Organized the page around the platform, its products, the team, and the pilot signup.',
      'Created one section for doctors and patients and another for pharmacies.',
      'Built out the typography, colors, and interface components in Adobe XD.',
    ],
    outcome: 'I designed the landing page and supporting interface components for Qare at iQuantile.',
    tools: ['Adobe XD', 'Visual hierarchy', 'UI components'],
    image: '/projects/qare.webp',
    accent: '#EAF6FD',
    featured: false,
  },
  {
    id: 'odin',
    title: 'ODIN',
    category: 'Warehouse & fulfillment · Enterprise UX',
    year: '2022',
    company: 'iStoreiSend · Malaysia',
    collaboration: 'Individual project',
    summary: 'Interface prototypes for ODIN, an internal warehouse and fulfillment system.',
    role: 'UX designer',
    challenge: 'Understand how the warehouse handled orders and reflect that work in the interface.',
    approach: [
      'Asked teams what the work needed to do and why.',
      'Worked with business and technical teams to design and review prototypes.',
      'Gathered feedback and coordinated design revisions as the work progressed.',
    ],
    outcome: 'My work on ODIN at iStoreiSend covered warehouse requirements, interface design, and reviews with the business and technical teams. That’s the part of the project I can speak to.',
    tools: ['Figma', 'Requirements', 'Enterprise UX'],
    image: null,
    accent: '#EAF6FD',
    featured: false,
  },
  {
    id: 'quantibly',
    title: 'Quantibly',
    category: 'Organization management · Enterprise UX',
    year: '2021–2022',
    company: 'iQuantile · Bangladesh',
    collaboration: 'Individual project',
    summary: 'Design work on an organization-management tool and its public website.',
    role: 'UX / UI designer',
    challenge: 'Give the website and web app a clear structure that suits users and the business.',
    approach: [
      'Researched what users and the business needed and wrote personas and user stories.',
      'Made sitemaps, wireframes, sketches, and paper prototypes, and helped with user testing.',
      'Designed a website prototype with a mobile version and helped design the web app.',
    ],
    outcome: 'I designed the public website and contributed to the internal tool at iQuantile. The internal materials are confidential.',
    tools: ['Adobe XD', 'User research', 'Information architecture', 'Prototyping'],
    image: null,
    accent: '#EAF6FD',
    featured: false,
    confidential: true,
  },
  {
    id: 'cozey',
    title: 'Cozey',
    category: 'E-commerce · Academic redesign',
    year: '2023',
    company: 'Centennial College · Canada',
    collaboration: 'Group pitch project',
    summary: 'A student-team UX audit and redesign proposal for shopping for furniture online.',
    role: 'UX audit & redesign within a student team',
    challenge: 'Review Cozey’s website and look for ways to make it easier to shop for furniture.',
    approach: [
      'Worked with classmates in the Interactive Media Management program.',
      'Contributed to a UX audit of the existing website.',
      'Built a website prototype for the class pitch.',
    ],
    outcome: 'We presented our UX audit and redesign prototype as a class pitch.',
    tools: ['Figma', 'UX audit', 'Prototyping'],
    image: null,
    accent: '#EAF6FD',
    featured: false,
  },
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
  headline: 'Design the storefront and admin tools',
  story: 'At Innovibiz Inc., a Toronto technology company, I helped redesign the Mid East Fashion storefront and admin panel. I worked with developers and QA to check the build against the approved designs.',
  highlights: [
    'Redesigned screens and workflows for the storefront and admin panel.',
    'Worked with developers as they built the approved designs.',
    'Reviewed the build with developers and QA and helped resolve differences from the designs.',
  ],
  projectIds: [mideastFashionProject.id],
  projectLabel: 'Project at Innovibiz',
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
    description: 'I confirm what customers need on site, install and support equipment, and troubleshoot issues on call.',
  },
  {
    period: innovibizExperience.period,
    title: innovibizExperience.role,
    company: `${innovibizExperience.company} · ${innovibizExperience.location}`,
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
    description: 'I break requests into steps, check who needs to approve each one, and follow up when dates or scope change.',
    items: ['Requirements gathering', 'Deadlines & approvals', 'Risks & delivery dependencies', 'Scope changes & issues'],
  },
  {
    title: 'Suppliers & orders',
    description: 'I compare quotes, stock, quality, lead times, and what each supplier can do. I recommend options to management and follow orders through production and delivery.',
    items: ['Finding suppliers', 'Comparing quotes', 'Pricing negotiation', 'Production & delivery follow-up'],
  },
  {
    title: 'Client & team updates',
    description: 'I keep clients, suppliers, and colleagues up to date, track who agreed to do what, and bring open decisions to the person responsible.',
    items: ['Client & supplier updates', 'Approvals & feedback', 'Meeting notes & next steps', 'Decision follow-up'],
  },
  {
    title: 'Reporting & invoice support',
    description: 'I use Excel, order logs, and Trello to keep job details easy to find. I also help with reports and check invoice or payment questions with finance.',
    items: ['Risk notes in Trello', 'Tracking & quotes in Excel', 'Order & invoice questions', 'Reporting & finance support'],
  },
];

export const professionalTools = [
  { title: 'Planning & tracking', context: 'Plan the work, check approvals, and track what’s due.', items: ['Trello', 'ClickUp', 'Microsoft Project', 'Miro'] },
  { title: 'Analysis & reporting', context: 'Compare quotes and order records in Excel and prepare reports and presentations.', items: ['Microsoft Excel', 'Word', 'PowerPoint'] },
  { title: 'Communication & files', context: 'Share updates, meeting notes, and approved project files.', items: ['Outlook', 'SharePoint', 'Google Drive'] },
  { title: 'Finance & design collaboration', context: 'Follow up on invoices and payments, review artwork, and work with prototypes.', items: ['Wave', 'Canva', 'Figma', 'Adobe XD'] },
];

export const certificates = [
  {
    title: 'UI / UX Design Specialization',
    issuer: 'CalArts · Coursera',
    date: 'July 2022',
  },
  {
    title: 'Complete Web & Mobile Designer: UI/UX, Figma, +more',
    issuer: 'Udemy · Zero To Mastery',
    date: 'July 2022',
  },
  {
    title: 'User Experience Design Essentials · Adobe XD',
    issuer: 'Udemy · Daniel Walter Scott',
    date: 'August 2021',
  },
];

export const education = [
  { title: 'Project Management', school: 'Sir Sandford Fleming College', qualification: 'Ontario Graduate Certificate', year: '2024' },
  { title: 'Interactive Media Management', school: 'Centennial College', qualification: 'Ontario Graduate Certificate', year: '2023', projectIds: ['cozey'] },
  { title: 'Computer Science & Engineering', school: 'North South University', qualification: 'Bachelor of Science', year: '2019' },
];

export const teaching = {
  title: 'Teaching design skills',
  description: 'On August 17, 2021, I led “Wireframe & Prototype in XD” at Synesis IT. I showed how to turn requirements into interface components, wireframes, and connected prototypes.',
};

// The mapped employer stops keep their original order and station numbers.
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
    projectLabel: 'Projects at Synesis IT',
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
    projectLabel: 'Projects at iQuantile',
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
    projectLabel: 'Project at iStoreiSend',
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
    employment: 'On-call · Overlapping roles',
    headline: 'Install, troubleshoot, and hand off',
    story: 'On call, I confirm what the site needs and how to get access, then install or troubleshoot equipment. I document completed work, troubleshooting steps, and exceptions. I escalate unresolved issues to Level 2 support.',
    highlights: [
      'Help install computers, peripherals, network devices, point-of-sale systems, and connected equipment.',
      'Check requirements and site access with the customer’s contact.',
      'Record work and exceptions, then pass unresolved issues to Level 2 support.',
    ],
    projectIds: dynamicInfotechProjects.map(project => project.id),
    projectLabel: 'Field-work case studies',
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
    story: 'As a Project Coordinator, I turn client requests into clear requirements, compare supplier options and coordinate approvals, schedules and production handoffs. I look beyond price to supplier capability, stock, lead times and delivery risk, then explain trade-offs to management. I track work in Trello and Excel, record relevant risk notes in Trello card descriptions and follow up with suppliers and clients before key deadlines. When requirements change or issues arise, I clarify options and escalate decisions when needed. I also help connect project records with invoice clarification, client communication and management follow-up.',
    highlights: [
      'Clarify client requirements, quantities, artwork, timing and acceptance needs; coordinate designer revisions and obtain final client approval before releasing work to suppliers.',
      'Compare supplier quotations, capabilities, stock and lead times; seek improved terms when appropriate and recommend viable options to management.',
      'Track deadlines and dependencies in Trello and Excel, record relevant risk concerns in Trello card descriptions, and coordinate mitigation or escalation with suppliers and the CEO.',
      'Communicate project status and outstanding decisions, coordinate meeting actions, and investigate order or invoice discrepancies with the colleagues responsible for finance.',
    ],
    projectIds: ['conference', 'multi-city-event', 'invoice-investigation', 'supplier-coordination', 'change-coordination', 'identify'],
    projectLabel: 'Project examples & working methods',
  },
];

export const professionalSummary = {
  headline: 'Project & Operations Coordinator',
  body: 'At Identify BDA, I help take projects from the first request to delivery. I compare supplier quotes, get approvals, track deadlines, and follow up on issues and invoices. My background includes UX design, technical work, and project management training.',
  location: 'Hamilton, Ontario, Canada',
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
