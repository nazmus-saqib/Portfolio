import { ereturnExpansion } from './design-evidence.js';
import { sectionTitles } from '../../synesis-section-titles.js';

export const ereturnCaseStudy = {
  ...ereturnExpansion,
  sectionTitles: sectionTitles,
  facts: [
    {
      "label": "My Role",
      "value": "UX Designer Within the Project Team"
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
      "title": "Enter the Service",
      "description": "Use NID-based phone verification or the separately mapped Tax Circle route."
    },
    {
      "title": "Set the Context",
      "description": "Select income-source checkboxes to exclude unnecessary forms."
    },
    {
      "title": "Enter Financial Details",
      "description": "Complete relevant forms and use Save Draft to save inputs manually."
    },
    {
      "title": "Complete Supporting Sections",
      "description": "Move through Rebate, Expenditure, Assets & Liabilities, and Tax & Payment."
    },
    {
      "title": "Prepare the Full Return File",
      "description": "Use Return View and Print to obtain a completed copy without submitting online."
    }
  ],
  decisions: [
    {
      "title": "Organize by the Information Someone Needs to Provide.",
      "situation": "Filing involved many related categories and detailed forms.",
      "decision": "The prototype grouped the work into income, assets and liabilities, rebate, expenditure, and tax/payment.",
      "reason": "The structure let reviewers see the overall scope before inspecting individual fields."
    },
    {
      "title": "Represent the Differences Within an Income Category.",
      "situation": "A single income category could cover situations that required different information.",
      "decision": "The design set used separate salary, business, and agricultural income forms and included “add more” states.",
      "reason": "The variants captured the detail behind a high-level requirement."
    },
    {
      "title": "Treat Access, Verification, and Review as Part of the Service.",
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
    "heading": "Delivered Before the Deadline",
    "body": "We demonstrated the design to the client and delivered it before the deadline."
  },
  reflection: "I learned to make three things clear for taxpayers: what information they needed, who handled the next step, and what followed.",
  showcaseNote: "Original prototype views, with personal details hidden where needed.",
  showcase: [
    {
      "image": "/projects/ereturn/images/ereturn.webp",
      "title": "A Clear Entry Into the Service",
      "alt": "Original eTax Services landing-page prototype with an eReturn entry",
      "caption": "The shared eTax Services prototype showed where taxpayers started before opening the filing forms."
    },
    {
      "image": "/projects/ereturn/images/prototype-registration.webp",
      "fullSize": "/projects/ereturn/images/prototype-registration.png",
      "title": "Registration and Verification",
      "alt": "Original prototype montage of registration, mismatch feedback, OTP entry and password setup",
      "caption": "Registration, correction, OTP verification, and password setup.",
      "basis": "Original Prototype"
    },
    {
      "image": "/projects/ereturn/images/prototype-overview.webp",
      "fullSize": "/projects/ereturn/images/prototype-overview.png",
      "title": "Forms and Tax/Payment Overview",
      "alt": "Original prototype montage of financial entry, assets and liabilities, and tax/payment views with personal information hidden",
      "caption": "Financial forms, manual saving, and tax/payment review.",
      "basis": "Privacy-Edited Prototype Screenshot"
    }
  ],
};
