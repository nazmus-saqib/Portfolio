import { biwtaCaseStudy } from './case-study.js';

export const biwtaProject = {
  id: 'biwta',
  richCaseStudy: biwtaCaseStudy,
  title: 'BIWTA',
  category: 'Public service · UX / UI',
  year: '2020–2021',
  company: 'Synesis IT · Bangladesh',
  collaboration: 'Individual project',
  summary: 'Four connected portal designs for passengers, ticketing agents, vessel authorities, and vessel owners.',
  role: 'UX / UI design',
  challenge: 'The ticketing service needed separate journeys for passengers, agents, vessel owners, and the authority.',
  approach: [
    'Reviewed the software requirements and translated user and client needs into personas and user stories.',
    'Visited a launch terminal to understand accommodation and physical ticketing, then designed booking and role-specific portal flows.',
    'Prepared the prototype for client demonstration, including vessel timetable requests and review screens.',
  ],
  outcome: 'A connected set of Adobe XD prototypes across the ticketing and administration experience, presented to the client.',
  tools: ['Adobe XD', 'User flows', 'Wireframing', 'Prototyping'],
  image: '/projects/biwta/images/biwta.webp',
  accent: '#EAF6FD',
  featured: false,
  gallery: [
    { src: '/projects/biwta/images/biwta.webp', alt: 'BIWTA passenger ticketing landing-page prototype' },
    { src: '/projects/biwta/images/biwta-agent.webp', alt: 'Agent ticket-purchase interface with vessel search results' },
    { src: '/projects/biwta/images/biwta-owner.webp', alt: 'Vessel-owner view of available launch services' },
    { src: '/projects/biwta/images/biwta-authority.webp', alt: 'Vessel timetable submission form' },
    { src: '/projects/biwta/images/biwta-admin.webp', alt: 'BIWTA administration timetable request list' },
  ],
};
