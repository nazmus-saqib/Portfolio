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
    context: {
      body: 'I was the sole field technician on site during a two-day visit to trace connectivity faults and replace affected cabling. I worked with remote Level 2 support and the site contact.',
    },
    facts: [
      { label: 'Role', value: fieldRole },
      { label: 'Client site', value: 'Air Liquide Store, Hamilton' },
      { label: 'Visit', value: 'Two-day visit' },
      { label: 'Worked with', value: 'Client’s remote Level 2 support and site contact' },
    ],
    fieldTasks: [
      {
        id: 'inactive-ports',
        title: 'Traced two inactive ports',
        work: 'I traced Port 1 and Port 6 with remote Level 2 support and found no signal on either line. We agreed to replace the affected wiring.',
        pictures: [
          {
            image: industrialJackToolsImage,
            title: 'Replacement RJ45 jack',
            alt: 'An Ethernet cable and cable termination tools on the floor',
          },
        ],
        result: 'I ran a new Ethernet cable and installed an RJ45 wall jack.',
      },
      {
        id: 'patch-panel-bypass',
        title: 'Bypassed the patch panel',
        work: 'A workstation lost internet access, and Level 2 support and I traced the fault to the patch panel. When Port 1 and the dispatch desk also lost their connections, we agreed to bypass the patch panel for those lines as well.',
        pictures: [
          {
            image: industrialPatchPanelImage,
            title: 'Bypassed the patch panel',
            alt: 'Technician working at the network rack from a stepladder',
          },
        ],
        result: 'I connected the workstation, Port 1 and the dispatch desk directly to the switch.',
      },
      {
        id: 'new-tv',
        title: 'Cabled for a new TV',
        work: 'I ran a separate Ethernet cable for the new TV in the dining area.',
        pictures: [
          {
            image: industrialDiningImage,
            title: 'Dining-area TV cable run',
            alt: 'A technician on a stepladder holding a cable near a wall',
            caption: 'Illustration of the new TV cable run.',
          },
        ],
        result: 'I documented the cabling and connection changes, and the site contact signed the service release at the end of the visit.',
      },
    ],
  },
};
