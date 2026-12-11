import { biwtaExpansion } from './design-evidence.js';
import { biwtaPortalPrototypes } from './prototype-gallery.js';
import { sectionTitles } from '../../synesis-section-titles.js';

export const biwtaCaseStudy = {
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
};
