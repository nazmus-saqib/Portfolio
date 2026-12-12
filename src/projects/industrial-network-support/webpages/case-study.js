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
      title: 'Two days of on-site network support',
      steps: [
        { action: 'Cable replacement', detail: 'Ports 1 and 6 had no signal. I ran a replacement cable and installed an RJ45 jack.' },
        { action: 'Patch-panel bypass', detail: 'I traced a workstation fault to the patch panel and moved affected lines directly to the switch.' },
        { action: 'TV cable run', detail: 'I ran a separate Ethernet cable to the dining-area TV’s new location.' },
      ],
    },
    lead: 'I was the sole field technician on site during a two-day visit to Air Liquide Store, Hamilton. I worked with the client’s remote Level 2 support to trace inactive lines and troubleshoot a patch-panel issue. I also ran a new cable to a relocated TV in the dining area.',
    facts: [
      { label: 'Role', value: fieldRole },
      { label: 'Client site', value: 'Air Liquide Store, Hamilton' },
      { label: 'Visit', value: 'Two-day visit' },
      { label: 'Worked with', value: 'Client’s remote Level 2 support and site contact' },
    ],
    context: {
      heading: 'The site reported several lost connections',
      body: 'Two Ethernet lines had no signal on the first day. On the second day, a workstation and the dispatch desk had connectivity issues, and the site also needed a cable at the dining-area TV’s new location.',
    },
    sectionTitles: {
      process: 'What I did each day',
    },
    sectionLabels: { process: 'Field workflow' },
    navigationLabels: { process: 'Visit workflow' },
    processNote: 'I traced the physical lines on site and agreed on the next steps with Level 2 support.',
    process: [
      {
        stage: 'Day 1 · Traced two inactive ports',
        label: 'Inactive ports',
        activity: 'I worked with Level 2 support to trace Port 1 and Port 6 and found no signal on either line. We agreed to replace the existing wiring, so I ran a new Ethernet cable and installed an RJ45 jack.',
        output: 'Replacement wiring and a new RJ45 wall jack.',
        pictures: [
          {
            image: industrialJackToolsImage,
            title: 'Day 1 · Replacement RJ45 jack',
            alt: 'An Ethernet cable and cable termination tools on the floor',
            caption: 'I installed the RJ45 jack as part of replacing the wiring after Ports 1 and 6 showed no signal.',
          },
        ],
      },
      {
        stage: 'Day 2 · Bypassed the patch panel',
        label: 'Patch panel',
        activity: 'I worked with Level 2 support to trace a workstation that had lost internet access. We identified a problem at the patch panel, so I connected the line directly to the switch. When Port 1 had no connection and the dispatch desk’s connection dropped, we agreed to bypass the patch panel for those lines as well.',
        output: 'Direct switch connections for the workstation, Port 1, and the dispatch desk.',
        pictures: [
          {
            image: industrialPatchPanelImage,
            title: 'Day 2 · Bypassed the patch panel',
            alt: 'Technician working at the network rack from a stepladder',
            caption: 'After tracing the fault with Level 2 support, I moved the affected connections directly to the switch.',
          },
        ],
      },
      {
        stage: 'Day 2 · Cabled the relocated TV',
        label: 'Relocated TV',
        activity: 'I ran a separate Ethernet cable to the dining-area TV’s new location.',
        output: 'A new Ethernet run for the relocated TV.',
        pictures: [
          {
            image: industrialDiningImage,
            title: 'Dining-area TV cable run',
            alt: 'A technician on a stepladder holding a cable near a wall',
            caption: 'Illustration of the cable run to the dining-area TV’s new location.',
          },
        ],
      },
    ],
    outcome: {
      heading: 'Two days of work documented and signed off',
      body: 'I documented the replacement cabling, the lines I moved directly to the switch, and the new TV cable run. The site contact signed the service release for the on-site work.',
    },
    reflection: 'I documented each change by connection so Level 2 could see which wiring I replaced and which lines I moved directly to the switch.',
  },
};
