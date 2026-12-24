import { fieldRole } from '../../dynamic-infotech/defaults.js';

const imageDirectory = '/projects/retail-health-checks/images';
const rackPhoto = `${imageDirectory}/retail-day11-network-rack.webp`;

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
  image: rackPhoto,
  accent: '#EAF6FD',
  featured: false,
  richCaseStudy: {
    context: {
      body: 'Over 11 on-site days at Old Navy Canada, I was the sole field technician checking checkout, network and back-office equipment. I coordinated incident triage and retesting with store staff, dispatch, Store Support and remote Level 2 and Network Support.',
    },
    challenge: 'Registers intermittently froze or dropped their connection, and payment terminals displayed “Lane Closed.” I had to isolate device faults from network issues while working around store activity.',
    workflowCover: {
      title: 'Coordination & risk mitigation',
      steps: [
        { action: 'Incident triage', detail: 'I used staff reports and known-working parts to isolate faults. An offline register stayed down after a cable swap, so I replaced its Ethernet adapter and restarted it.' },
        { action: 'Escalation and follow-up', detail: 'Store Support escalated a secondary connection outage to Network Support. I followed up on the outage and supplied photos for a replacement checkout stand.' },
        { action: 'Service verification', detail: 'I tested the register through a full checkout, including the cash drawer. Store staff confirmed a test transaction after I installed the replacement stand.' },
      ],
    },
    resultTitle: 'Checkout and payment functions verified',
    result: 'The offline register came back online. Payments and receipt printing worked once the connection stabilized. I also tested eight handhelds and eight Zebra printers. Store Support helped resolve two printer faults, and the remaining two received replacement batteries.',
    facts: [
      { label: 'Role', value: fieldRole },
      { label: 'Site', value: 'Old Navy Canada, Lime Ridge Mall, Hamilton, Ontario' },
      { label: 'Duration', value: '11 on-site days' },
      { label: 'Worked with', value: 'Store staff, dispatch, and remote Level 2 and Network Support' },
    ],
    fieldTasks: [
      {
        id: 'day-1',
        title: 'Day 1 · Headsets and walkie-talkies',
        work: 'I tested each headset for charge, speaker and microphone function, and checked every walkie-talkie. Several headsets and one walkie-talkie failed. I checked the charging dock, set faulty units aside and asked Store Support how replacements could be requested.',
        pictures: [
          {
            image: `${imageDirectory}/retail-day1-radio-docks.webp`,
            title: 'Walkie-talkie charging docks',
            alt: 'Rows of walkie-talkies in charging docks with red and green indicator lights',
          },
          {
            image: `${imageDirectory}/retail-day1-headsets.webp`,
            title: 'Headsets and microphones',
            alt: 'Wired headsets and microphones in their storage box',
          },
        ],
        result: 'I cleaned the dock and headset box, organized the cables and handed the faulty units and replacement guidance to store management. I kept dispatch updated.',
      },
      {
        id: 'day-2',
        title: 'Day 2 · Charging dock and printer checks',
        work: [
          'I traced a dead mobile charging dock to a disconnected power cable, reconnected it and tested both docks. Four of the eight Zebra printers I checked had battery or print faults. A colour test print confirmed that the office printer’s cartridge warnings were early alerts.',
          'I worked through the four printer faults with Store Support. I also checked the manager’s computers and the Surface Pro 11 workstation, including its login and accessories.',
        ],
        pictures: [
          {
            image: `${imageDirectory}/retail-day2-printer-inspection.webp`,
            title: 'Zebra printer inspection',
            alt: 'Zebra label printers in charging cradles on a back-office shelf',
          },
          {
            image: `${imageDirectory}/retail-day2-test-print.webp`,
            title: 'Zebra test print',
            alt: 'A Zebra mobile printer feeds two Old Navy test labels',
          },
          {
            image: `${imageDirectory}/retail-day2-workstation.webp`,
            title: 'Back-office workstation checks',
            alt: 'Two workstations with detachable keyboards beside a back-office monitor',
          },
        ],
        result: 'Both docks worked. Store Support helped resolve two printer faults and recorded battery requests for the other two. I shared the findings with store management.',
      },
      {
        id: 'day-3',
        title: 'Day 3 · Desk and handheld phone tests',
        work: 'I tested calling, hold, park and transfer on the desk phone and tested Zoom Phone on all eight handhelds. One handheld needed activation. I confirmed that with staff and worked with Store Support to get the activation code.',
        pictures: [
          {
            image: `${imageDirectory}/retail-day3-desk-phone.webp`,
            title: 'Yealink desk phone',
            alt: 'Yealink desk phone with its main menu open',
          },
          {
            image: `${imageDirectory}/retail-day3-zoom-phone.webp`,
            title: 'Zoom Phone checks on Zebra handhelds',
            alt: 'Zebra handhelds lined up beside a laptop for phone testing',
          },
        ],
        result: 'I activated Zoom Phone on the handheld and confirmed that calls worked with store staff.',
      },
      {
        id: 'day-4',
        title: 'Day 4 · Wi-Fi coverage and printer batteries',
        work: [
          'Staff reported weak Wi-Fi near the back office, loading dock and checkout. I used ping to check connectivity across the store and escalated the coverage issue to Network Support after Store Support’s checks.',
          'I also confirmed which two printers needed new batteries with Store Support and replaced them.',
        ],
        pictures: [
          {
            image: `${imageDirectory}/retail-day4-checkout-area.webp`,
            title: 'Checkout area',
            alt: 'Old Navy checkout counter with a row of registers, scanners and cash drawers',
          },
          {
            image: `${imageDirectory}/retail-day4-loopback-ping.webp`,
            title: 'Windows loopback ping example',
            alt: 'Windows Command Prompt showing four successful replies from a local loopback ping',
            caption: 'A local loopback check verifies that Windows responds to its own ping.',
          },
        ],
        result: 'Network Support resolved the Wi-Fi issue. Store staff and I verified coverage across the store.',
      },
      {
        id: 'day-5',
        title: 'Day 5 · Handheld inventory and spare batteries',
        work: 'I checked the handhelds’ power, buttons and apps, tested battery swaps and verified the spare batteries. Store Support guided me through the Device Locator inventory check.',
        pictures: [
          {
            image: `${imageDirectory}/retail-day5-handheld-inventory.webp`,
            title: 'Zebra handheld inventory',
            alt: 'Zebra handhelds arranged around a laptop on the work surface',
          },
        ],
        result: 'I confirmed every device was accounted for and reporting, and returned the spare batteries to the dock.',
      },
      {
        id: 'day-6',
        title: 'Day 6 · Payment terminals and receipt printing',
        work: 'The Verifone payment terminals showed “lane closed”. I confirmed the terminal model and got the instructions for pairing it with the Zebra handhelds. Store Support identified a secondary connection outage and escalated it to Network Support. I followed up by phone and email.',
        pictures: [
          {
            image: `${imageDirectory}/retail-day6-payment-terminals.webp`,
            title: 'Payment terminal checks',
            alt: 'Four Verifone payment terminals displaying “Lane Closed”',
          },
        ],
        result: 'Payments and receipt printing worked after the connection stabilized. Store Support confirmed the issue could be closed.',
      },
      {
        id: 'day-7',
        title: 'Day 7 · Register, charging and scanner faults',
        work: [
          'Staff reported intermittent register drops and freezing. I checked the connections, restarted the affected tablets and ran full checkout tests, including a payment-terminal test after idle time.',
          'Charger swaps isolated a charging fault to the adapter and stand. A scanner that worked at another register also failed at the affected checkout, pointing to the connection path. I sent Store Support photos of the adapter.',
        ],
        pictures: [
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
            image: `${imageDirectory}/retail-day7-invue-stand.webp`,
            title: 'Checkout tablet stand',
            alt: 'Checkout tablet connected by a white adapter beside an opened tablet stand',
          },
          {
            image: `${imageDirectory}/retail-day7-checkout-wiring.webp`,
            title: 'Checkout wiring',
            alt: 'Checkout station above a network box, power strip and bundled cables',
          },
        ],
        result: 'Store Support ordered a replacement stand. I checked the remaining registers and found no other faults.',
      },
      {
        id: 'day-8',
        title: 'Day 8 · Offline register and printer batteries',
        work: [
          'I checked the connections on an offline register and tried a replacement Ethernet cable. When it stayed offline, I replaced the Ethernet adapter and restarted the register.',
          'I checked the discharge rate on three printer batteries, ran test prints and worked with Store Support on the battery replacement request. I also followed up on delivery of the replacement stand.',
        ],
        pictures: [
          {
            image: `${imageDirectory}/retail-checkout-ethernet.webp`,
            title: 'Ethernet link check',
            alt: 'Blue Ethernet cable connected to checkout equipment beside two link lights',
          },
          {
            image: `${imageDirectory}/retail-day8-checkout-cables.webp`,
            title: 'Offline register cabling',
            alt: 'Blue and orange cables beneath the checkout counter',
          },
          {
            image: `${imageDirectory}/retail-day8-printer-battery-check.webp`,
            title: 'Printer battery check',
            alt: 'Three Zebra label printers on the test bench',
          },
          {
            image: `${imageDirectory}/retail-day8-ethernet-warning.webp`,
            title: 'Ethernet connection warning',
            alt: 'Register screen displaying an Ethernet connection warning',
          },
        ],
        result: 'The register came back online. I verified it with a full checkout test, including the cash drawer.',
      },
      {
        id: 'day-9',
        title: 'Day 9 · Replacement stand and checkout unit',
        work: 'I installed and set up the replacement stand and checkout unit after the Day 7 charging diagnosis. I handed the old equipment to store management.',
        pictures: [
          {
            image: `${imageDirectory}/retail-day9-checkout-test.webp`,
            title: 'Checkout transaction test',
            alt: 'Checkout tablet on its replacement stand with the transaction screen open',
          },
        ],
        result: 'Store management confirmed a test transaction, which closed the charging issue.',
      },
      {
        id: 'day-10',
        title: 'Day 10 · Register audit and scanner fix',
        work: [
          'I audited the registers, restarted affected tablets and flagged recurring issues. I sent Store Support the tablet health report and reported a missing secondary connection.',
          'I restarted the affected checkout equipment, moved the scanner cable from the stand to the printer and reset the scanner. Store Support also traced an unrecognized printer to another store and reinstalled the RFID app on an affected device.',
        ],
        pictures: [],
        result: 'Support confirmed that the network was stable and the scanner worked. Store staff verified the RFID app, and the affected printer batteries were replaced.',
      },
      {
        id: 'day-11',
        title: 'Day 11 · Network switch and rack cabling',
        work: 'I installed a network switch and organized the cabling in the server rack.',
        pictures: [
          {
            image: rackPhoto,
            title: 'Network switch and rack cabling',
            alt: 'Technician on a ladder working with blue cables in a wall-mounted network rack',
          },
        ],
        result: 'I left the rack with cleaner, more organized cable runs.',
      },
    ],
  },
};
