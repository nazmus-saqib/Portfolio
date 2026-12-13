const summary = 'I redesigned parts of the fashion storefront and its admin panel, then helped developers and QA check the build against the designs.';

export const mideastFashionProject = {
  id: 'mideast-fashion',
  title: 'Mid East Fashion',
  category: 'E-commerce · UX / UI',
  year: '2023',
  company: 'Innovibiz Inc. · Toronto',
  collaboration: 'Team project',
  summary,
  role: 'UX Designer',
  tools: ['Interface design', 'Workflow design', 'Developer handoff', 'Design QA'],
  image: '/projects/mideast-fashion/images/storefront-homepage.jpg',
  imageAlt: 'Current Mid East Fashion homepage with the storefront menu and a modest-fashion banner',
  imageCredit: 'Current public storefront',
  accent: '#EAF6FD',
  featured: false,
  websiteLink: {
    url: 'https://mideastfashion.ca/',
    label: 'Visit the current Mid East Fashion storefront',
    description: 'See the public store as it is today, including its collections, catalog, search, and cart.',
  },
  richCaseStudy: {
    coverCaption: 'Customer storefront and administrative panel',
    lead: summary,
    facts: [
      { label: 'My role', value: 'UX Designer' },
      { label: 'Employer', value: 'Innovibiz Inc., a technology company in Toronto' },
      { label: 'Employment period', value: 'Mar 2023–Sep 2023' },
      { label: 'Scope', value: 'Customer-facing storefront and administrative panel' },
    ],
    context: {
      heading: 'One platform, two different jobs',
      body: [
        'At Innovibiz Inc., I helped redesign Mid East Fashion’s online store for modest fashion and related products. Shoppers used the storefront to find and compare products, while staff worked in the admin panel.',
        'I worked on both sides of the store. Shoppers needed enough product information to decide what to do next. Staff needed clear labels, actions, and feedback to keep track of the task at hand.',
      ],
    },
    contribution: {
      items: [
        'Redesigned interface elements and workflows for the storefront and admin panel.',
        'Worked with developers to turn the approved designs into the website.',
        'Checked the build with developers and quality assurance (QA) against the design specifications and followed up on differences.',
      ],
    },
    sectionTitles: {
      challenges: 'Storefront and admin design priorities',
      process: 'Redesign, handoff, and design QA',
      requirements: 'Design review criteria',
    },
    sectionLabels: {
      challenges: 'Two sides of e-commerce',
      process: 'From design to implementation',
      requirements: 'Check the experience in the build',
    },
    navigationLabels: { process: 'Redesign and handoff', challenges: 'Storefront and admin', requirements: 'Design review criteria' },
    challengesNote: 'Shoppers and staff needed clear next steps in different situations.',
    challenges: [
      {
        title: 'Help shoppers see the next step',
        detail: 'Shoppers needed to understand the products in front of them and see what they could do next.',
        response: 'For the storefront, I looked at product information and next steps together. The goal was to give shoppers enough information to decide and make their next action easy to spot.',
      },
      {
        title: 'Keep staff oriented during a task',
        detail: 'Staff needed to see where they were in a task and what each action changed.',
        response: 'I worked on the controls in the context of each admin task. The aim was to make each step clear for people who used the panel regularly.',
      },
    ],
    processNote: 'Here’s how I worked with the team from redesign to review.',
    process: [
      {
        stage: 'Redesign',
        activity: 'I revised interface elements and workflows for shoppers finding their way through the storefront and for staff doing repeated work in the admin panel.',
        output: 'Revised interface elements and workflows for the storefront and admin panel.',
      },
      {
        stage: 'Developer handoff',
        activity: 'I supported the developers as they built the approved designs. We used the design specifications to agree on how the pages should look and what each action should do.',
        output: 'Developer handoff and support as the approved designs moved into the build.',
      },
      {
        stage: 'Design QA',
        activity: 'I checked the build against the design specifications with developers and QA. We worked through differences together.',
        output: 'A review of the build and follow-up on differences from the design.',
      },
    ],
    evidenceIntro: 'The review focused on the approved storefront and admin designs.',
    requirements: [
      {
        need: 'Could shoppers identify the next step?',
        response: 'The goal was for product information and navigation to support the decision at each step and make the next action easy to see.',
        evidence: 'A check for the storefront.',
      },
      {
        need: 'Could staff tell what an action changed?',
        response: 'The goal was for labels, available actions, and feedback to make it clear where staff were in a task and what had happened.',
        evidence: 'A check for the admin panel.',
      },
      {
        need: 'Did the build match the approved design?',
        response: 'I compared the layout, controls, and interactions with the specifications and reviewed differences with developers and QA.',
        evidence: 'I reviewed the build with the team and helped follow up on differences from the design specifications.',
      },
    ],
    outcome: {
      heading: 'From approved designs to a reviewable build',
      body: 'I contributed to the storefront and admin redesign, shared the approved designs with developers, and checked the build against the design specifications with developers and QA. We worked together on issues that came up in the review.',
    },
    reflection: 'I learned that a handoff needed both the screen layout and the expected behavior at each step so designers, developers, and QA could check the same details in the build.',
  },
};
