import { fieldRole } from '../../dynamic-infotech/defaults.js';

const imageDirectory = '/projects/retail-health-checks/images';
const retailImage = `${imageDirectory}/retail-checkout-ethernet.webp`;

export const retailHealthChecks = {
  id: 'retail-health-checks',
  title: 'Retail technology health checks',
  category: 'Field service · Retail technology',
  storyType: 'field-service',
  company: 'Dynamic Infotech · Canada',
  collaboration: 'On-site troubleshooting with remote Level 2 support',
  summary: 'During an 11-day health check at Old Navy in Hamilton, I worked with Level 2 support to restore an offline register and verify checkout.',
  role: fieldRole,
  tools: ['Technology health-check checklist', 'Ethernet cable and adapter swaps', 'Comparative device testing', 'Store-led transaction tests', 'Support handoff'],
  image: retailImage,
  accent: '#EAF6FD',
  featured: false,
  richCaseStudy: {
    workflowCover: {
      title: 'How I brought an offline register back online',
      steps: [
        { action: 'Connection check', detail: 'Checked the switch and tested a replacement Ethernet cable with Level 2 support.' },
        { action: 'Adapter swap', detail: 'Replaced the Ethernet adapter and restarted the register.' },
        { action: 'Checkout test', detail: 'The store manager completed a full transaction.' },
      ],
    },
    lead: 'I was the sole field technician on site for an 11-day technology health check at Old Navy Canada in Lime Ridge Mall, Hamilton. On Days 7 and 8, I investigated checkout faults with Old Navy’s remote Level 2 support. The store manager confirmed the offline register was back in service by completing a full transaction.',
    facts: [
      { label: 'Role', value: fieldRole },
      { label: 'Site', value: 'Old Navy Canada, Lime Ridge Mall, Hamilton, Ontario' },
      { label: 'Duration', value: '11 on-site days' },
      { label: 'Worked with', value: 'Old Navy’s remote Level 2 support and store staff' },
    ],
    context: {
      heading: 'Checkout faults during a store-wide health check',
      body: [
        'The checklist covered store networking and Wi-Fi, checkout, store IT, and customer-facing equipment. On Day 7, the manager reported a checkout station losing its connection after sitting idle and another freezing during use. On Day 8, a register showed a service unavailable error and stayed offline after my initial checks.',
        'I worked around store activity and asked the manager to verify the results with real checkout steps. Level 2 support approved extra time on Day 7 so I could continue the checks.',
      ],
    },
    contribution: {
      items: [
        'Checked connections behind the checkout counters, from the local switch to the register tablet and peripherals.',
        'Reported the failed connection to Level 2, tried the cable change they suggested, then swapped the adapter and restarted the register.',
        'Asked the store manager to retest checkout and logged equipment replacement needs for the store and Level 2.',
      ],
    },
    sectionTitles: {
      process: 'How I investigated the checkout faults',
      challenges: 'What the tests narrowed down',
      productDetails: 'Full technology checklist',
    },
    sectionLabels: { process: 'Days 7 and 8', challenges: 'Troubleshooting', productDetails: 'Scope' },
    navigationLabels: { process: 'Field workflow', challenges: 'Troubleshooting', productDetails: 'Full checklist' },
    processNote: 'Day 7 focused on intermittent faults. Day 8 ended with the manager’s full checkout test.',
    process: [
      {
        stage: 'Day 7 · Intermittent checkout faults',
        activity: 'I inspected the connections behind two checkout stations, including the local switch, iPad, payment terminal, and scanner. After I restarted the iPads, the manager tested checkout. She repeated the test for the idle fault 15 minutes later with a full transaction.',
        output: 'Both stations worked during repeated checks. The cause of the intermittent fault remained open.',
      },
      {
        stage: 'Day 7 · Comparison with working equipment',
        activity: 'I tried a working charger with the iPad and compared scanner behaviour at a working checkout. I shared the results with Level 2 and flagged the charging hardware and receipt printer for follow-up.',
        output: 'Support and the store had a record of the tests and the equipment that still needed attention.',
      },
      {
        stage: 'Day 8 · Offline register',
        activity: 'I checked the local switch and checkout connections, then called Level 2 support. I described the service error and swapped the Ethernet cable at their direction. The register remained offline, so I changed the Ethernet adapter and restarted it.',
        output: 'The register came back online after the adapter swap and restart.',
      },
      {
        stage: 'Day 8 · Manager’s checkout test',
        activity: 'The manager scanned items, completed a transaction, and opened and closed the cash drawer. I recorded that the register worked during the check and tracked equipment requests separately.',
        output: 'A confirmed checkout test at handoff, with follow-up items still recorded.',
      },
    ],
    challenges: [
      {
        title: 'The cable swap left the register offline',
        detail: 'On Day 8, I checked the physical connections and tested the cable first with guidance from Level 2. The same service error remained after the cable swap.',
        response: 'I changed the Ethernet adapter and restarted the register. The manager verified that checkout worked again after those two steps.',
      },
      {
        title: 'A scanner worked at another checkout',
        detail: 'On Day 7, I compared the scanner with working equipment at another checkout to see whether the fault followed the device or the station.',
        response: 'The comparison pointed to the printer-side connection. I reported that to Level 2 and the store, and left the receipt-printer replacement open for follow-up.',
      },
    ],
    showcase: [
      {
        image: retailImage,
        title: 'Ethernet link check',
        alt: 'Blue Ethernet cable connected to checkout equipment beside two link lights',
        caption: 'I checked the physical connection before restarting and retesting the register.',
      },
      {
        image: `${imageDirectory}/retail-pos-station.webp`,
        title: 'Register and peripheral checks',
        alt: 'Checkout tablet with a dark screen, barcode scanner, and part of the receipt printer',
        caption: 'I checked the tablet and its peripherals before the manager tested checkout.',
      },
      {
        image: `${imageDirectory}/retail-day8-checkout-cables.webp`,
        title: 'Offline register cabling',
        alt: 'Blue and orange cables beneath the checkout counter',
        caption: 'I traced the cabling under the counter before swapping the cable and adapter.',
      },
      {
        image: `${imageDirectory}/retail-charging-adapter.webp`,
        title: 'Charging adapter test',
        alt: 'A blue-gloved hand holds the connector end of a charging adapter',
        caption: 'I tested a working charger and flagged the original adapter for follow-up.',
      },
    ],
    evidenceIntro: 'The Day 8 checklist covered store systems beyond the checkout faults.',
    productDetails: {
      areas: [
        { title: 'Network and checkout', body: 'Store network and Wi-Fi, tablet POS registers, payment devices, barcode scanners, receipt printers, cash drawers, and charging equipment.' },
        { title: 'Mobile equipment and communications', body: 'Handhelds, mobile payment devices, desk and mobile Zoom phones, walkie-talkies, and mobile label and RFID printers.' },
        { title: 'Workstations and back-office equipment', body: 'Surface Pro manager station and dock, back-office workstation and printers, and employee time clocks.' },
        { title: 'Store systems', body: 'Price checkers, traffic counters, digital locks, keypads and lockers, and the video wall.' },
        { title: 'Maintenance and handoff', body: 'Equipment housekeeping, reporting, and a handoff of open issues to store management and Support staff.' },
      ],
    },
    outcome: {
      heading: 'Offline register restored and tested at handoff',
      body: 'The Day 8 register was back online and passed the manager’s full checkout test. The checklist still listed weak Wi-Fi near the back office and registers with Network Support. Equipment requests, including a printer battery and a register stand awaiting delivery, remained follow-ups.',
    },
    reflection: 'A full transaction told us more than a network indicator alone. For the intermittent faults, I recorded the conditions that triggered them, the checks we ran, and what still needed follow-up.',
  },
};
