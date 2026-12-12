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
      title: 'How I brought an offline register back online',
      steps: [
        { action: 'Connection check', detail: 'Checked the switch and tested a replacement Ethernet cable with Level 2 support.' },
        { action: 'Adapter swap', detail: 'Replaced the Ethernet adapter and restarted the register.' },
        { action: 'Checkout test', detail: 'The store manager completed a full transaction.' },
      ],
    },
    lead: 'I was the sole field technician on site for an 11-day technology health check at Old Navy Canada in Lime Ridge Mall, Hamilton. I worked with store staff, dispatch, and Old Navy’s Store and Network Support teams to check equipment, isolate faults and follow up on repairs.',
    facts: [
      { label: 'Role', value: fieldRole },
      { label: 'Site', value: 'Old Navy Canada, Lime Ridge Mall, Hamilton, Ontario' },
      { label: 'Duration', value: '11 on-site days' },
      { label: 'Worked with', value: 'Store staff, dispatch, and remote Level 2 and Network Support' },
    ],
    context: {
      heading: 'A store-wide check with checkout and connectivity faults',
      body: [
        'The checklist covered equipment staff used across the store, from headsets and handheld printers to checkout, payments and Wi-Fi. Some faults were intermittent. I used staff reports and comparisons with working equipment to decide what to test next.',
        'I worked around store activity and asked staff to verify fixes with calls, prints and checkout transactions. I kept dispatch informed and coordinated extra time for troubleshooting when it was needed.',
      ],
    },
    contribution: {
      items: [
        'Worked through the checklist and used working chargers, scanners and cables to narrow down equipment faults.',
        'Shared findings and equipment photos or health reports with Store Support. Coordinated network escalations and followed up on replacement requests.',
        'Asked store staff to verify changes in use, recorded what passed and handed off the equipment or requests still needing attention.',
      ],
    },
    sectionTitles: {
      process: 'What I did on each of the 11 days',
      challenges: 'What the tests narrowed down',
      productDetails: 'Full technology checklist',
    },
    sectionLabels: { process: '11-day visit', challenges: 'Troubleshooting', productDetails: 'Scope' },
    navigationLabels: { process: 'Field workflow', challenges: 'Troubleshooting', productDetails: 'Full checklist' },
    processNote: 'Select a day to see what I checked, who I worked with and what we confirmed. Photos are available for Days 7 and 8.',
    process: [
      {
        stage: 'Day 1 · Headsets and radios',
        label: 'Radios',
        activity: 'I tested headset charging, speakers and microphones, then checked each radio. Several headsets and one radio failed. I checked the charging dock, separated the faulty units and confirmed the replacement route with Store Support. I kept dispatch informed.',
        output: 'I cleaned the dock, organized the cables and handed the faulty units and test findings to store management.',
      },
      {
        stage: 'Day 2 · Charging docks and printers',
        label: 'Printers',
        activity: 'I found a disconnected power cable, reconnected it and verified both mobile charging docks. I tested power, network, display and printing on eight Zebra printers. Store Support helped resolve two of the four printer faults and recorded the other two for battery replacement. I also ran a color test on the office printer to check its supply warnings and tested the manager PCs and Surface Pro workstation.',
        output: 'Both charging docks worked. Store management received the printer findings and the remaining battery requests.',
      },
      {
        stage: 'Day 3 · Phone activation',
        label: 'Phone',
        activity: 'I tested calls, hold, park and transfer on the desk phone and checked Zoom Phone on all eight handhelds. One handheld needed activation. I confirmed the scope with store staff and worked with Store Support, who escalated the activation to their higher-level team.',
        output: 'I activated the device and confirmed calls worked with store staff.',
      },
      {
        stage: 'Day 4 · Store Wi-Fi and batteries',
        label: 'Wi-Fi',
        activity: 'I surveyed Wi-Fi across the store and used ping to check connectivity. I found weak coverage near the back office, loading dock and checkout. I escalated the issue from Store Support to Network Support. I also confirmed the two affected Zebra printers with Store Support before replacing their batteries.',
        output: 'Network Support resolved the Wi-Fi issue, and I verified strong signal throughout the store with staff.',
      },
      {
        stage: 'Day 5 · Handheld device audit',
        label: 'Handheld',
        activity: 'I checked power, keys, app launch and battery swaps on the Zebra handhelds. Store staff confirmed that every unit was accounted for. Store Support walked me through Device Locator to check whether each device was reporting.',
        output: 'All handhelds were accounted for and reporting. The spare batteries tested healthy and went back on the dock.',
      },
      {
        stage: 'Day 6 · Payment devices',
        label: 'Payment',
        activity: 'The Verifone payment devices displayed “lane closed.” Store Support identified an outage on the secondary connection and provided the pairing instructions. I escalated the connection issue to Network Support and followed up by email and phone until Store Support confirmed the result.',
        output: 'The secondary connection stabilized. Payments and receipt printing worked, and Store Support confirmed closure.',
      },
      {
        stage: 'Day 7 · Intermittent checkout faults',
        label: 'Checkout',
        activity: 'Staff reported connection drops, freezing, charging trouble and a scanner fault across four stations. I checked connections, restarted the affected iPads, and asked the manager to test transactions, including an idle-period retest. Charger swaps narrowed the charging fault to the adapter and InVue stand. A known-good scanner still failed at the affected station, pointing to its connection path.',
        output: 'The manager’s checkout retests passed. Store Support ordered a replacement stand after reviewing the adapter photos. I checked the remaining registers and found no other faults during that check.',
        pictures: [
          {
            image: `${imageDirectory}/retail-pos-station.webp`,
            title: 'Register and peripheral checks',
            alt: 'Checkout tablet with a dark screen, barcode scanner, and part of the receipt printer',
            caption: 'I checked the tablet and its peripherals before the manager tested checkout.',
          },
          {
            image: `${imageDirectory}/retail-charging-adapter.webp`,
            title: 'Charging adapter test',
            alt: 'A blue-gloved hand holds the connector end of a charging adapter',
            caption: 'I tested a working charger and flagged the original adapter for follow-up.',
          },
        ],
      },
      {
        stage: 'Day 8 · Offline register and printer batteries',
        label: 'Offline register',
        initiallySelected: true,
        activity: 'I checked the local switch and register connections with Level 2 support. A replacement Ethernet cable left the register offline, so I swapped the Ethernet adapter and restarted it. I also observed battery discharge and test-printed RFID labels on three Zebra printers, shared the results with Store Support and followed up on the stand delivery.',
        output: 'The register came back online, and the manager validated it with a full transaction and cash drawer check. Store Support provided the printer battery replacement request.',
        pictures: [
          {
            image: retailImage,
            title: 'Ethernet link check',
            alt: 'Blue Ethernet cable connected to checkout equipment beside two link lights',
            caption: 'I checked the physical connection before restarting and retesting the register.',
          },
          {
            image: `${imageDirectory}/retail-day8-checkout-cables.webp`,
            title: 'Offline register cabling',
            alt: 'Blue and orange cables beneath the checkout counter',
            caption: 'I traced the cabling under the counter before swapping the cable and adapter.',
          },
        ],
      },
      {
        stage: 'Day 9 · Checkout stand replacement',
        label: 'Stand',
        activity: 'I installed the replacement InVue stand and new POS register unit for the station with the Day 7 charging fault. I handed the removed equipment to store management.',
        output: 'Store management confirmed a test transaction and closed the checkout issue.',
      },
      {
        stage: 'Day 10 · Register and network follow-up',
        label: 'Network',
        activity: 'During another register audit, I restarted tablets to clear recurring warnings and sent Store Support the tablet health report. They reported that the secondary network was down. I checked the rack router and reported that no secondary network cable was connected. For the scanner, I restarted the connected equipment, moved the scanner cable from the stand to the printer and reset the scanner.',
        output: 'Support confirmed the network was stable and verified the scanner fix. Store Support identified a handheld printer assigned to another store and reinstalled the RFID app. Store staff verified the app, and the printer batteries were replaced.',
      },
      {
        stage: 'Day 11 · Network rack setup',
        label: 'Rack setup',
        activity: 'I installed a network switch in the server rack and reorganized the cabling.',
        output: 'The rack was left with cleaner, better-organized cabling.',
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
        response: 'A working scanner still failed at the affected register, which pointed to the connection path. I shared the result with Level 2 and store staff.',
      },
    ],
    evidenceIntro: 'The technology checklist covered systems throughout the store.',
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
      heading: 'Checkout and equipment fixes verified with store staff',
      body: 'The Day 8 register came back online and passed the manager’s full checkout test. Network Support resolved the weak Wi-Fi found during the store survey, and I verified coverage with staff. Store management also tested the replacement checkout stand and POS unit. I followed up on the scanner, RFID app and printer batteries, then finished the visit by installing a network switch and organizing the rack cabling.',
    },
    reflection: 'For intermittent faults, I recorded the conditions staff reported and repeated the test after changes. A working checkout transaction, call or print gave staff and support a clear result to use when deciding what to close and what to follow up.',
  },
};
