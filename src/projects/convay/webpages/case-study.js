import { convayExpansion } from './design-evidence.js';
import { sectionTitles } from '../../synesis-section-titles.js';

export const convayCaseStudy = {
  ...convayExpansion,
  sectionTitles,
  lead: 'Convay brought meetings, people, permissions, rooms, and billing into one tool. I helped with research, early designs, and user testing, and designed selected screens.',
  facts: [
    { label: 'My role', value: 'UX designer within the product team' },
    { label: 'Product', value: 'Convay · Synesis IT in-house product' },
    { label: 'Methods', value: 'Requirements, personas, analysis, wireframes, and testing' },
    { label: 'Contribution', value: 'Selected website, Windows, and macOS application screens' },
  ],
  context: {
    heading: 'Understand the product around the meeting.',
    body: [
      'Synesis IT built Convay as an in-house video-conferencing tool. The prototype shows the meeting dashboard alongside screens for people, roles, teams, rooms, licenses, subscriptions, and billing.',
      'I started with the software requirements and mapped what users and the business needed. I helped create personas, stories, sitemaps, wireframes, and paper prototypes. I also contributed to competitive and SWOT analysis and user testing, and designed selected pages for the website and desktop apps.',
    ],
  },
  storyboardIntro: 'Follow two roles in the prototype. A participant handles meetings, while an administrator manages the organization and its resources.',
  storyboard: [
    { actor: 'Meeting / host perspective', title: 'Get an overview', description: 'The dashboard brings upcoming meetings and quick meeting actions into one starting view.' },
    { actor: 'Meeting / host perspective', title: 'Choose the next action', description: 'The prototype presents options for starting, joining, or scheduling a meeting alongside upcoming meeting information.' },
    { actor: 'Organization administrator', title: 'Manage people and access', description: 'Separate views represent users, invitations, roles, and role details.' },
    { actor: 'Organization administrator', title: 'Coordinate shared resources', description: 'Rooms, teams, and available or assigned licenses have dedicated management views.' },
    { actor: 'Account administration', title: 'Keep the account in view', description: 'Subscription and billing views represent the account work supporting the conferencing service.' },
  ],
  decisions: [
    {
      title: 'Distinguish a participant’s work from administration.',
      situation: 'Joining a meeting and managing an organization are different tasks within the same product.',
      decision: 'The dashboard emphasizes meetings and quick actions. Dedicated management areas hold users, roles, rooms, subscriptions, and billing.',
      reason: 'This makes the product’s different responsibilities visible. A task can be understood in the context of the person who needs to carry it out.',
    },
    {
      title: 'Make permissions an explicit part of the structure.',
      situation: 'An organization needs to distinguish access to meeting functions from privileges to manage the account.',
      decision: 'The role-management views distinguish owner, administrator, user, and custom-role information, with separate role details and membership views.',
      reason: 'The prototype gives the team something specific to review when discussing responsibilities and access, beyond a general request for “user management.”',
    },
    {
      title: 'Represent the state of a shared resource.',
      situation: 'A room or license needs to be understood in terms of its use and availability.',
      decision: 'The design set includes room-management and history views, plus assigned, available, and all-license views for host and room licenses.',
      reason: 'These states make resource-management requirements more concrete. They connect the inventory of a resource with the work of assigning and reviewing it.',
    },
  ],
  contribution: {
    heading: 'Explore, structure, and contribute within the team.',
    paragraphs: [
      'I helped translate product requirements into user and business needs, supported competitive and SWOT analysis, and worked on the sitemap, wireframes, paper prototypes, and user testing.',
      'I designed selected screens for the website and the Windows and macOS apps. The prototype is the team’s shared work and shows where those screens fit.',
    ],
    items: ['SRS interpretation, personas, and user stories', 'Competitive and SWOT analysis', 'Sitemaps, wireframes, and paper prototypes', 'User testing and selected interface designs'],
  },
  outcome: {
    heading: 'A contribution to a broader product design.',
    body: 'The team’s Adobe XD prototype shows how people could go from joining a meeting to managing the organization and its account. My designs were part of that larger project.',
  },
  reflection: 'I learned to see where a single task fits into a larger product. Who needs to do it? What access do they have? What resources are available to them?',
  showcaseNote: 'Original dashboard preview from the shared team prototype. Other management areas are described from their source artboards; no replacement screens have been invented for this showcase.',
  showcase: [
    { image: '/projects/convay/images/convay.webp', title: 'Meetings in the context of the organization', alt: 'Original Convay dashboard prototype with upcoming meetings and quick actions', caption: 'A dashboard preview from the shared product-design file, showing the meeting overview and surrounding navigation. Names and meeting values are prototype content. Source: Convay_Applicaiton.xdc.' },
  ],
};
