// Case-study narratives grounded in the supplied project record and artifacts.
// Reconstructed explanations are labeled separately from original evidence.
// Keep source documents, personal records, and editorial questions outside the site.
import { biwtaExpansion } from './case-studies/biwta.js';
import { biwtaPortalPrototypes } from './case-studies/biwta-prototypes.js';
import { ereturnExpansion } from './case-studies/ereturn.js';
import { convayExpansion } from './case-studies/convay.js';

const sectionTitles = {
  needs: 'User story, need, and problem',
  requirements: 'Requirements analysis',
  research: 'Research, learnings, and findings',
  challenges: 'From challenges to design solutions',
  personas: 'User personas',
  process: 'Design thinking process',
  sketches: 'Initial sketch study',
  wireframe: 'From sketch to wireframe',
  sitemap: 'Site map and information architecture',
  inspiration: 'Inspiration board',
  competitive: 'Competitive analysis and findings',
  productDetails: 'Product details',
  registrationJourneys: 'Registration journeys and service handoffs',
  planningArtifacts: 'Original planning artifacts',
  evaluation: 'Evaluation tasks and review criteria',
  showcase: 'Prototype and mockup showcase',
};

export const synesisCaseStudies = {
  biwta: {
    ...biwtaExpansion,
    sectionTitles: { ...sectionTitles, needs: 'Client needs and user stories' },
    lead: "I designed four connected portals so passengers could book trips, agents could sell tickets, vessel authorities could request schedules, and owners could track sales.",
    facts: [
      {
        "label": "My role",
        "value": "Individual UX / UI design assignment"
      },
      {
        "label": "Client",
        "value": "BIWTA · Synesis IT, Bangladesh"
      }
    ],
    context: {
      "heading": "One booking connected several roles.",
      "body": "The portals let passengers book journeys, agents assist with purchases, vessel authorities request schedules from BIWTA, and owners monitor sales and disbursements."
    },
    storyboardIntro: "Follow a passenger from search to booking, then see how the other portals supported the journey.",
    storyboard: [
      {
        "title": "Find a journey",
        "description": "Compare vessels, times, and fares by route and date."
      },
      {
        "title": "Choose a place",
        "description": "Choose deck admission or pick a chair, sofa, bed, or cabin."
      },
      {
        "title": "Review and pay",
        "description": "Check passenger details and fare, then choose payment."
      },
      {
        "title": "Receive the ticket",
        "description": "Check that payment went through, then review the transaction details and ticket."
      },
      {
        "title": "Manage a change",
        "description": "Separate flows covered failed payment, changes, cancellation, and verification."
      }
    ],
    decisions: [
      {
        "title": "Direct and assisted bookings needed different payment steps.",
        "situation": "Both workflows ended with a ticket, with different responsibilities at checkout.",
        "decision": "The passenger prototype offered payment-method and gateway choices.",
        "reason": "The comparison clarified which steps passengers handled themselves."
      },
      {
        "title": "Make a timetable request traceable across the handoff.",
        "situation": "A timetable request needed to pass from the person supplying expected journey details to the authority reviewing them.",
        "decision": "The request views included identifiers, dates, and status.",
        "reason": "That gave both sides a record of the request, its status, and what BIWTA returned after review."
      },
      {
        "title": "Include the work after the main booking path.",
        "situation": "The design also needed to account for what happened after purchase.",
        "decision": "The design set covered failed payment, change and cancellation confirmations, and verification-code states alongside the successful booking sequence.",
        "reason": "Passengers and agents could see what to do if a payment failed or a booking needed to change."
      }
    ],
    contribution: {
      "items": [
        "Read the software requirements and defined four portals",
        "Visited a launch terminal to understand layouts",
        "Developed personas and role-specific flows",
        "Designed user and administration interfaces",
        "Demonstrated the prototype to the client"
      ]
    },
    outcome: {
      "heading": "Delivered for client review",
      "body": "I delivered role-specific Adobe XD prototypes and demonstrated the service to the client."
    },
    reflection: "I learned to make it clear who owned each step and what they needed from the person before them.",
    showcaseNote: "Choose a portal, then explore its screens. Extracted from the supplied PDF, with an additional preserved XD preview for the agent. Personal and account details are hidden where needed.",
    showcasePortals: biwtaPortalPrototypes,
  },
  ereturn: {
    ...ereturnExpansion,
    sectionTitles: sectionTitles,
    lead: "I helped turn paper tax forms into an online process for preparing a return, with online submission optional.",
    facts: [
      {
        "label": "My role",
        "value": "UX designer within the project team"
      },
      {
        "label": "Client",
        "value": "National Board of Revenue · Synesis IT"
      }
    ],
    context: {
      "heading": "Make paper forms easier to navigate digitally.",
      "body": "Five sections organized the forms: Income, Rebate, Expenditure, Assets & Liabilities, and Tax & Payment. Taxpayers could choose the forms they needed, save their work manually, and get a copy of the finished return without submitting it online."
    },
    storyboardIntro: "See how the design let a taxpayer verify their account, fill in the right forms, and get a copy of the completed return.",
    storyboard: [
      {
        "title": "Enter the service",
        "description": "Use NID-based phone verification or the separately mapped Tax Circle route."
      },
      {
        "title": "Set the context",
        "description": "Select income-source checkboxes to exclude unnecessary forms."
      },
      {
        "title": "Enter financial details",
        "description": "Complete relevant forms and use Save Draft to save inputs manually."
      },
      {
        "title": "Complete supporting sections",
        "description": "Move through Rebate, Expenditure, Assets & Liabilities, and Tax & Payment."
      },
      {
        "title": "Prepare the full return file",
        "description": "Use Return View and Print to obtain a completed copy without submitting online."
      }
    ],
    decisions: [
      {
        "title": "Organize by the information someone needs to provide.",
        "situation": "Filing involved many related categories and detailed forms.",
        "decision": "The prototype grouped the work into income, assets and liabilities, rebate, expenditure, and tax/payment.",
        "reason": "The structure let reviewers see the overall scope before inspecting individual fields."
      },
      {
        "title": "Represent the differences within an income category.",
        "situation": "A single income category could cover situations that required different information.",
        "decision": "The design set used separate salary, business, and agricultural income forms and included “add more” states.",
        "reason": "The variants captured the detail behind a high-level requirement."
      },
      {
        "title": "Treat access, verification, and review as part of the service.",
        "situation": "Taxpayers needed to get into the right account and understand what the final review reported about their return and payment status.",
        "decision": "The prototype included registration, password and verification states, a mobile-number mismatch state, payment verification, and a return summary.",
        "reason": "Reviewers could check how taxpayers started, how they could correct a mismatch, and how the information came together for review."
      }
    ],
    contribution: {
      "items": [
        "Gathered client requirements and contributed to team analysis",
        "Contributed research, wireframes, and prototypes",
        "Supported usability testing",
        "Demonstrated and delivered the design with the team"
      ]
    },
    outcome: {
      "heading": "Delivered before the deadline",
      "body": "We demonstrated the design to the client and delivered it before the deadline."
    },
    reflection: "I learned to make three things clear for taxpayers: what information they needed, who handled the next step, and what followed.",
    showcaseNote: "Original prototype views, with personal details hidden where needed.",
    showcase: [
      {
        "image": "/projects/ereturn.webp",
        "title": "A clear entry into the service",
        "alt": "Original eTax Services landing-page prototype with an eReturn entry",
        "caption": "The shared eTax Services prototype showed where taxpayers started before opening the filing forms."
      },
      {
        "image": "/projects/ereturn/prototype-registration.webp",
        "fullSize": "/projects/ereturn/prototype-registration.png",
        "title": "Registration and verification",
        "alt": "Original prototype montage of registration, mismatch feedback, OTP entry and password setup",
        "caption": "Registration, correction, OTP verification, and password setup.",
        "basis": "Original prototype"
      },
      {
        "image": "/projects/ereturn/prototype-overview.webp",
        "fullSize": "/projects/ereturn/prototype-overview.png",
        "title": "Forms and tax/payment overview",
        "alt": "Original prototype montage of financial entry, assets and liabilities, and tax/payment views with personal information hidden",
        "caption": "Financial forms, manual saving, and tax/payment review.",
        "basis": "Privacy-edited prototype screenshot"
      }
    ],
  },
  convay: {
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
      { image: '/projects/convay.webp', title: 'Meetings in the context of the organization', alt: 'Original Convay dashboard prototype with upcoming meetings and quick actions', caption: 'A dashboard preview from the shared product-design file, showing the meeting overview and surrounding navigation. Names and meeting values are prototype content. Source: Convay_Applicaiton.xdc.' },
    ],
  },
};
