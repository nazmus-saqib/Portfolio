import { fieldRole } from '../../dynamic-infotech/defaults.js';

const imageDirectory = '/projects/retail-health-checks/images';
const retailImage = `${imageDirectory}/retail-checkout-ethernet.webp`;

export const retailHealthChecks = {
  id: 'retail-health-checks',
  title: 'Retail technology health checks at Old Navy Canada, Lime Ridge Mall, Hamilton',
  category: 'Field service · Retail technology',
  storyType: 'field-service',
  company: 'Dynamic Infotech · Canada',
  collaboration: 'On-site troubleshooting with remote Level 2 support',
  summary: 'Over 11 on-site days, I checked Old Navy’s store technology, troubleshot register and payment faults, and coordinated repairs and retests with store staff and remote support.',
  role: fieldRole,
  tools: ['Technology health-check checklist', 'Ethernet cable and adapter swaps', 'Comparative device testing', 'Store-led transaction tests', 'Support handoff'],
  image: retailImage,
  accent: '#EAF6FD',
  featured: false,
  richCaseStudy: {
    workflowCover: {
      title: 'Project overview',
      steps: [
        { action: 'Equipment checks', detail: 'Worked through a store-wide checklist, from checkout to the back office.' },
        { action: 'Fault investigation', detail: 'Used staff reports and tested working parts to narrow down intermittent faults.' },
        { action: 'Verification', detail: 'Asked staff to confirm fixes with live calls, test prints and checkout transactions.' },
      ],
    },
    lead: 'I was the sole field technician on site and worked around store activity.',
    facts: [
      { label: 'Role', value: fieldRole },
      { label: 'Site', value: 'Old Navy Canada, Lime Ridge Mall, Hamilton, Ontario' },
      { label: 'Duration', value: '11 on-site days' },
      { label: 'Worked with', value: 'Store staff, dispatch, and remote Level 2 and Network Support' },
    ],
    workPhotos: [
      {
        image: `${imageDirectory}/retail-pos-station.webp`,
        title: 'Register and peripheral checks',
        alt: 'Checkout tablet with a dark screen, barcode scanner, and part of the receipt printer',
      },
      {
        image: `${imageDirectory}/retail-charging-adapter.webp`,
        title: 'Charging adapter test',
        alt: 'A blue-gloved hand holds the connector end of a charging adapter',
      },
      {
        image: retailImage,
        title: 'Ethernet link check',
        alt: 'Blue Ethernet cable connected to checkout equipment beside two link lights',
      },
      {
        image: `${imageDirectory}/retail-day8-checkout-cables.webp`,
        title: 'Offline register cabling',
        alt: 'Blue and orange cables beneath the checkout counter',
      },
    ],
    productDetails: {
      areas: [
        { title: 'Network and checkout', body: 'I checked the store network and Wi-Fi, tablet POS registers, payment devices, scanners, receipt printers, cash drawers and charging equipment.' },
        { title: 'Mobile equipment and communications', body: 'I checked handheld power, keys, apps and batteries, verified inventory with Device Locator, and tested desk and mobile Zoom phones, headsets, walkie-talkies, and label and RFID printers.' },
        { title: 'Back office and store systems', body: 'I checked the manager’s Surface Pro and dock, back-office computers and printers, and employee time clocks. The checklist also covered price checkers, traffic counters, digital locks, keypads and lockers, and the video wall.' },
        { title: 'Coordination and handoff', body: 'I updated dispatch when troubleshooting needed more time. I sent Store Support equipment photos, test results and a tablet health report, followed up on replacement requests, and handed faulty units and open issues to store management.' },
      ],
    },
    challenges: [
      {
        title: 'Checkout connections, charging and scanning',
        detail: 'Staff reported intermittent disconnections, freezing, charging trouble and a scanner fault. One register stayed offline after I checked the connections and tried a replacement Ethernet cable.',
        response: 'I worked with Level 2 support to check the switch, then replaced the Ethernet adapter and restarted the offline register. I compared chargers to isolate a fault in a charging adapter and stand. A working scanner also failed at the affected checkout, which led me to check the connection path. I rerouted the scanner cable and reset the scanner.',
      },
      {
        title: 'Store Wi-Fi and payment connectivity',
        detail: 'Staff reported weak Wi-Fi near the back office, loading dock and checkout. Payment devices showed “lane closed” when Store Support identified a secondary connection outage.',
        response: 'I surveyed the store and used ping to check connectivity. I escalated both issues to Network Support and followed up with Store Support by phone and email. During a later register audit, I also reported that no secondary network cable was connected at the router.',
      },
      {
        title: 'Printers, charging docks and phone activation',
        detail: 'Four of eight Zebra printers had battery or printing faults. A dock lost power and one handheld needed Zoom Phone activation.',
        response: 'I reconnected the dock’s power cable, checked printer battery discharge and ran test prints. I coordinated battery replacements with Store Support and worked with their higher-level team to activate the handheld.',
      },
    ],
    outcome: {
      body: 'The manager completed full test transactions on the recovered and replacement registers, including a cash-drawer check on the recovered unit. Staff and support verified Wi-Fi coverage, payments and receipt printing, and confirmed the scanner, RFID app and handheld calling worked. I finished the visit by installing a network switch and organizing the rack cabling.',
    },
  },
};
