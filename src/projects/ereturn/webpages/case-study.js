import { ereturnExpansion } from './design-evidence.js';
import { sectionTitles } from '../../synesis-section-titles.js';

export const ereturnCaseStudy = {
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
      "image": "/projects/ereturn/images/ereturn.webp",
      "title": "A clear entry into the service",
      "alt": "Original eTax Services landing-page prototype with an eReturn entry",
      "caption": "The shared eTax Services prototype showed where taxpayers started before opening the filing forms."
    },
    {
      "image": "/projects/ereturn/images/prototype-registration.webp",
      "fullSize": "/projects/ereturn/images/prototype-registration.png",
      "title": "Registration and verification",
      "alt": "Original prototype montage of registration, mismatch feedback, OTP entry and password setup",
      "caption": "Registration, correction, OTP verification, and password setup.",
      "basis": "Original prototype"
    },
    {
      "image": "/projects/ereturn/images/prototype-overview.webp",
      "fullSize": "/projects/ereturn/images/prototype-overview.png",
      "title": "Forms and tax/payment overview",
      "alt": "Original prototype montage of financial entry, assets and liabilities, and tax/payment views with personal information hidden",
      "caption": "Financial forms, manual saving, and tax/payment review.",
      "basis": "Privacy-edited prototype screenshot"
    }
  ],
};
