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
    fieldTasks: [
      {
        id: 'equipment-checks',
        title: 'Equipment and charging checks',
        work: [
          'I checked handhelds, headsets, walkie-talkies, charging docks, printers, and desk and mobile Zoom phones. I verified handheld inventory with Device Locator. Four of the eight Zebra printers I checked had battery or print faults, so I ran test prints and tracked battery discharge with Store Support.',
          'At checkout, charger swaps narrowed the charging fault to the POS adapter and stand. I sent equipment photos to Store Support and followed up on a replacement.',
          'The checklist also covered the manager’s Surface Pro and dock, back-office computers and printers, employee time clocks, price checkers, traffic counters, digital locks, keypads and lockers, and the video wall.',
        ],
        pictures: [
          {
            image: `${imageDirectory}/retail-charging-adapter.webp`,
            title: 'Charging adapter test',
            alt: 'A blue-gloved hand holds the connector end of a charging adapter',
          },
        ],
        result: 'I reconnected the mobile dock’s power cable and verified the dock worked. Printer batteries were replaced, and store staff confirmed handheld calling and the RFID app worked. Store Support ordered a replacement stand, and I handed faulty units and outstanding requests to store management.',
      },
      {
        id: 'network-and-payments',
        title: 'Network and payment diagnostics',
        work: [
          'Staff reported weak Wi-Fi near the back office, loading dock and checkout. I surveyed the store, used ping to check connectivity and escalated to Network Support.',
          'When payment devices showed “lane closed,” Store Support identified a secondary connection outage. I followed up by phone and email. During a later register audit, I reported that no secondary network cable was connected at the router.',
        ],
        pictures: [
          {
            image: retailImage,
            title: 'Ethernet link check',
            alt: 'Blue Ethernet cable connected to checkout equipment beside two link lights',
          },
        ],
        result: 'Network Support resolved the weak Wi-Fi, and I verified coverage with store staff. Payments and receipt printing worked after the secondary connection stabilized. I also installed a network switch and organized the rack cabling.',
      },
      {
        id: 'register-repair',
        title: 'Register repair and retests',
        work: [
          'I checked connections and restarted affected tablets when staff reported intermittent drops and freezing, then asked the manager to retest checkout. I worked with Level 2 support to check the switch and connections on an offline register. A replacement Ethernet cable left one register offline, so I replaced its Ethernet adapter and restarted the register.',
          'A working scanner also failed at the affected checkout, which pointed to the connection path. I rerouted the scanner cable to the printer and reset the scanner. I sent Store Support the tablet health report and updated dispatch when troubleshooting needed more time.',
        ],
        pictures: [
          {
            image: `${imageDirectory}/retail-pos-station.webp`,
            title: 'Register and peripheral checks',
            alt: 'Checkout tablet with a dark screen, barcode scanner, and part of the receipt printer',
          },
          {
            image: `${imageDirectory}/retail-day8-checkout-cables.webp`,
            title: 'Offline register cabling',
            alt: 'Blue and orange cables beneath the checkout counter',
          },
        ],
        result: 'The offline register came back online and passed the manager’s full checkout test, including the cash drawer. Store management confirmed a test transaction after I installed the replacement stand and POS unit. Support verified the scanner fix.',
      },
    ],
  },
};
