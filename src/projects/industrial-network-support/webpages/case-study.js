import { fieldRole } from '../../dynamic-infotech/defaults.js';

const imageDirectory = '/projects/industrial-network-support/images';
const industrialJackToolsImage = `${imageDirectory}/industrial-rj45-tools.jpg`;
const industrialDiningImage = `${imageDirectory}/industrial-dining-cable.jpg`;
const industrialPatchPanelImage = `${imageDirectory}/industrial-patch-panel-bypass.webp`;

export const industrialNetworkSupport = {
  id: 'industrial-network-support',
  title: 'Industrial site network support at Air Liquide Store, Hamilton',
  category: 'Field service · Industrial IT',
  storyType: 'field-service',
  company: 'Dynamic Infotech · Canada',
  collaboration: 'On-site cabling and troubleshooting with remote Level 2 support',
  summary: 'During a two-day visit to Air Liquide Store, Hamilton, I worked with remote Level 2 support to trace network faults, replace cabling and move affected connections directly to the switch.',
  role: fieldRole,
  tools: ['Ethernet tracing', 'RJ45 termination', 'Patch-panel bypass', 'Service reporting'],
  image: industrialDiningImage,
  accent: '#EAF6FD',
  featured: false,
  richCaseStudy: {
    workflowCover: {
      title: 'Project overview',
      steps: [
        { action: 'Existing cabling', detail: 'Checked the site’s Ethernet runs.' },
        { action: 'Workstation and dispatch', detail: 'Investigated lost connections with Level 2 support.' },
        { action: 'New TV', detail: 'Added a separate connection for the dining area.' },
      ],
    },
    lead: 'I was the sole field technician on site for the connectivity and cabling work.',
    facts: [
      { label: 'Role', value: fieldRole },
      { label: 'Client site', value: 'Air Liquide Store, Hamilton' },
      { label: 'Visit', value: 'Two-day visit' },
      { label: 'Worked with', value: 'Client’s remote Level 2 support and site contact' },
    ],
    workPhotos: [
      {
        image: industrialJackToolsImage,
        title: 'Replacement RJ45 jack',
        alt: 'An Ethernet cable and cable termination tools on the floor',
      },
      {
        image: industrialPatchPanelImage,
        title: 'Bypassed the patch panel',
        alt: 'Technician working at the network rack from a stepladder',
      },
      {
        image: industrialDiningImage,
        title: 'Dining-area TV cable run',
        alt: 'A technician on a stepladder holding a cable near a wall',
        caption: 'Illustration of the new TV cable run.',
      },
    ],
    productDetails: {
      areas: [
        { title: 'Existing network runs', body: 'I traced inactive or intermittent connections from the affected outlets and desks back to the rack with Level 2 support.' },
        { title: 'Dining-area TV cabling', body: 'I ran a separate Ethernet cable for the new TV in the dining area.' },
      ],
    },
    challenges: [
      {
        title: 'Two ports had no signal',
        detail: 'I traced Port 1 and Port 6 with Level 2 support and found no signal on either line.',
        response: 'We agreed to replace the existing wiring, so I ran a new Ethernet cable and installed an RJ45 wall jack.',
      },
      {
        title: 'Workstation and dispatch connections dropped',
        detail: 'A workstation lost internet access, and Level 2 support and I traced the problem to the patch panel.',
        response: 'I connected the workstation directly to the switch. When Port 1 had no connection and the dispatch desk’s connection also dropped, Level 2 and I agreed to bypass the patch panel for those lines as well.',
      },
    ],
    outcome: {
      body: 'I documented the cabling and connection changes. The site contact signed the service release at the end of the visit.',
    },
  },
};
