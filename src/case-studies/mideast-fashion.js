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
  image: null,
  accent: '#EAF6FD',
  featured: false,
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
        'Mid East Fashion is an online store for modest fashion and related products. I helped redesign it at Innovibiz Inc. Shoppers use the storefront to find and compare products. Staff use the admin panel to get their work done.',
        'I worked on both sides of the store. On the storefront, shoppers need enough product information to decide what to do next. In the admin panel, staff need clear labels, actions, and feedback so they can keep track of where they are in a task.',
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
    challengesNote: 'Shoppers and staff each need to see what to do next, in different situations.',
    challenges: [
      {
        title: 'Help shoppers see the next step',
        detail: 'A shopper needs to make sense of the products in front of them and see what they can do next.',
        response: 'For the storefront, I looked at product information and next steps together. A shopper should have enough information to decide, with the next action easy to spot.',
      },
      {
        title: 'Keep staff oriented during a task',
        detail: 'An administrative workflow has to help people see which task they are in and what an action changes.',
        response: 'I worked on the controls in the context of each admin task. Labels, controls, and feedback should make each step clear when staff come back to the panel regularly.',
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
    evidenceIntro: 'These are questions to ask when checking a build against the approved design.',
    requirements: [
      {
        need: 'Can shoppers identify the next step?',
        response: 'Check whether product information and navigation support the decision at that step. Look for a clear action that follows from what the shopper sees.',
        evidence: 'A check for the storefront.',
      },
      {
        need: 'Can staff tell what an action changed?',
        response: 'Follow a task across its steps. Check whether labels, the available actions, and feedback make it clear where staff are and what has happened.',
        evidence: 'A check for the admin panel.',
      },
      {
        need: 'Does the build match the approved design?',
        response: 'Compare the layout, controls, and interaction behavior with the specifications. Use any differences to focus the review with developers and QA.',
        evidence: 'I reviewed the build with the team and helped follow up on differences from the design specifications.',
      },
    ],
    outcome: {
      heading: 'From approved designs to a reviewable build',
      body: 'I contributed to the storefront and admin redesign, shared the approved designs with developers, and checked the build against the design specifications with developers and QA. We worked together on issues that came up in the review.',
    },
    reflection: 'At handoff, I’d describe what should happen at each step alongside the screen layout. That gives design, development, and QA the same thing to check in the build.',
    websiteLink: {
      url: 'https://mideastfashion.ca/',
      label: 'Visit the current Mid East Fashion storefront',
      description: 'See the public store as it is today, including its collections, catalog, search, and cart.',
    },
  },
};
