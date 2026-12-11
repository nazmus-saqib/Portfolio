const fieldRole = 'Field Technician, Level 1';
const imageDirectory = '/projects/dynamic-infotech';

const retailImage = `${imageDirectory}/retail-checkout-ethernet.webp`;
const storageImage = `${imageDirectory}/storage-drive-bays.webp`;
const industrialJackToolsImage = `${imageDirectory}/industrial-rj45-tools.jpg`;
const industrialDiningImage = `${imageDirectory}/industrial-dining-cable.jpg`;

const retailHealthChecks = {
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

const retailStorageInstallation = {
  id: 'retail-storage-installation',
  title: 'Retail storage installation',
  category: 'Field service · Retail equipment',
  storyType: 'field-service',
  company: 'Dynamic Infotech · Canada',
  collaboration: 'On-site installation with Level 2 and vendor support',
  summary: 'I installed storage equipment with remote guidance and helped verify that it worked after vendor setup.',
  role: fieldRole,
  tools: ['Equipment identification', 'Onsite installation', 'Remote coordination', 'Functional verification'],
  image: storageImage,
  accent: '#EAF6FD',
  featured: false,
  richCaseStudy: {
    workflowCover: {
      title: 'From onsite installation to remote setup',
      steps: [
        { action: 'Equipment check', detail: 'Checked the store’s setup with store IT and the vendor.' },
        { action: 'Installation and handoff', detail: 'Installed the hardware on site and handed it over to the vendor for remote setup.' },
        { action: 'Final check', detail: 'Checked that the equipment worked after setup and licensing.' },
      ],
    },
    lead: 'I was the sole field technician on site to install the store’s storage equipment. I worked with the client’s remote Level 2 support and confirmed the local setup with store IT and the vendor. The vendor configured the unit remotely, and I helped verify it after setup and licensing.',
    facts: [
      { label: 'Role', value: fieldRole },
      { label: 'Setting', value: 'Retail field-service visit' },
      { label: 'Worked with', value: 'Client’s remote Level 2 support, store IT, and the vendor' },
      { label: 'Vendor scope', value: 'Remote configuration' },
    ],
    context: {
      heading: 'Why the installation plan changed',
      body: [
        'The setup I found at the store differed from the installation plan. Before installing the unit, I checked what needed to change with store IT and the vendor.',
        'I followed the remote guidance and supplied two patch cables for the installation. Once the hardware was in place, the vendor could start configuration.',
      ],
    },
    contribution: {
      items: [
        'Located the storage equipment and confirmed the onsite work with store IT and the vendor.',
        'Installed the equipment under remote guidance and supplied two patch cables.',
        'Handed over the installation for remote setup and helped verify operation at the end of the visit.',
      ],
    },
    sectionTitles: {
      process: 'From locating the unit to checking that it worked',
      challenges: 'Decisions that shaped the installation',
      productDetails: 'What was checked at handoff',
    },
    sectionLabels: { process: 'Field workflow', challenges: 'Installation', productDetails: 'Verification' },
    navigationLabels: { process: 'Field workflow', challenges: 'Installation decisions', productDetails: 'Verification' },
    processNote: 'I confirmed the physical setup first, then handed the installed unit over for remote configuration.',
    process: [
      {
        stage: 'Equipment identification',
        activity: 'I located the unit at the store and checked the planned installation against what I found onsite.',
        output: 'The equipment identified and the difference in setup raised with store IT and the vendor.',
      },
      {
        stage: 'On-site installation',
        activity: 'I confirmed how to proceed with store IT and the vendor, then followed remote guidance to install the unit and supplied two patch cables.',
        output: 'The physical installation ready for the vendor.',
      },
      {
        stage: 'Handoff for remote setup',
        activity: 'I coordinated the handoff once the onsite work was complete. The vendor configured the equipment remotely, and licensing was complete before the final check.',
        output: 'Remote setup and licensing complete.',
      },
      {
        stage: 'Final check before leaving',
        activity: 'After remote setup, I helped verify that the equipment was operating.',
        output: 'Equipment confirmed working at the final check.',
      },
    ],
    challenges: [
      {
        title: 'The store setup differed from the plan',
        detail: 'The work order described the intended installation, but the setup I found onsite was different. Proceeding depended on clarifying what the store and vendor needed.',
        response: 'I confirmed the equipment and the next steps with store IT and the vendor, then completed the local work with remote guidance.',
      },
      {
        title: 'Configuration depended on the installation',
        detail: 'The equipment needed to be installed onsite before configuration and licensing could be completed.',
        response: 'I handled the local installation and coordinated with the vendor for remote setup and the final check.',
      },
    ],
    showcase: [
      {
        image: storageImage,
        title: 'Installed unit ready for setup',
        alt: 'Front of a storage enclosure with two closed drive bays',
      },
      {
        image: `${imageDirectory}/storage-drive-tray.webp`,
        title: 'Drive bay access',
        alt: 'Drive tray partly extended from the storage enclosure',
      },
    ],
    evidenceIntro: 'I helped verify the unit after installation, remote setup, and licensing.',
    productDetails: {
      areas: [
        { title: 'Hardware in place', body: 'I installed the storage unit onsite under remote guidance and supplied the two patch cables needed for the work.' },
        { title: 'Remote setup complete', body: 'The vendor configured the installed equipment remotely. Licensing was complete before we verified operation.' },
        { title: 'Working at the end of the visit', body: 'Operation was verified after both the onsite and remote work were complete.' },
      ],
    },
    outcome: {
      heading: 'Storage equipment working at handoff',
      body: 'The equipment worked at the end-of-visit check, after I completed the installation and the vendor finished remote configuration.',
    },
    reflection: 'I learned to confirm the physical setup before installing equipment and agree on what needed to be verified before I left.',
  },
};

const industrialNetworkSupport = {
  id: 'industrial-network-support',
  title: 'Industrial site network support',
  category: 'Field service · Industrial IT',
  storyType: 'field-service',
  company: 'Dynamic Infotech · Canada',
  collaboration: 'On-site cabling and troubleshooting with remote Level 2 support',
  summary: 'I worked with remote Level 2 support to trace network faults, replace cabling, and move affected connections directly to the switch across two site visits.',
  role: fieldRole,
  tools: ['Ethernet tracing', 'RJ45 termination', 'Patch-panel bypass', 'Service reporting'],
  image: industrialDiningImage,
  accent: '#EAF6FD',
  featured: false,
  richCaseStudy: {
    workflowCover: {
      title: 'Network support across two site visits',
      steps: [
        { action: 'Cable replacement', detail: 'Ports 1 and 6 had no signal. I ran a replacement cable and installed an RJ45 jack.' },
        { action: 'Patch-panel bypass', detail: 'I traced a workstation fault to the patch panel and moved affected lines directly to the switch.' },
        { action: 'TV cable run', detail: 'I ran a separate Ethernet cable to the dining-area TV’s new location.' },
      ],
    },
    lead: 'I was the sole field technician on site for two visits on December 1 and 2, 2026. I worked with the client’s remote Level 2 support to trace inactive lines and troubleshoot a patch-panel issue. I also ran a new cable to a relocated TV in the dining area.',
    facts: [
      { label: 'Role', value: fieldRole },
      { label: 'Setting', value: 'Industrial site' },
      { label: 'Visits', value: 'December 1–2, 2026' },
      { label: 'Worked with', value: 'Client’s remote Level 2 support and site contact' },
    ],
    context: {
      heading: 'The site reported several lost connections',
      body: 'Two Ethernet lines had no signal on the first visit. On the return visit, a workstation and the dispatch desk had connectivity issues, and the site also needed a cable at the dining-area TV’s new location.',
    },
    sectionTitles: {
      process: 'What I did on each visit',
      showcase: 'Work images',
    },
    sectionLabels: { process: 'Field workflow', showcase: 'On-site work' },
    navigationLabels: { process: 'Visit workflow', showcase: 'Work images' },
    processNote: 'I traced the physical lines on site and agreed on the next steps with Level 2 support.',
    process: [
      {
        stage: 'Dec 1 · Traced two inactive ports',
        activity: 'I worked with Level 2 support to trace Port 1 and Port 6 and found no signal on either line. We agreed to replace the existing wiring, so I ran a new Ethernet cable and installed an RJ45 jack.',
        output: 'Replacement wiring and a new RJ45 wall jack.',
      },
      {
        stage: 'Dec 2 · Bypassed the patch panel',
        activity: 'I worked with Level 2 support to trace a workstation that had lost internet access. We identified a problem at the patch panel, so I connected the line directly to the switch. When Port 1 had no connection and the dispatch desk’s connection dropped, we agreed to bypass the patch panel for those lines as well.',
        output: 'Direct switch connections for the workstation, Port 1, and the dispatch desk.',
      },
      {
        stage: 'Dec 2 · Cabled the relocated TV',
        activity: 'I ran a separate Ethernet cable to the dining-area TV’s new location.',
        output: 'A new Ethernet run for the relocated TV.',
      },
    ],
    showcase: [
      {
        image: industrialJackToolsImage,
        title: 'Dec 1 · Replacement RJ45 jack',
        alt: 'An Ethernet cable and cable termination tools on the floor',
        caption: 'I installed the RJ45 jack as part of replacing the wiring after Ports 1 and 6 showed no signal.',
      },
      {
        image: industrialDiningImage,
        title: 'Dining-area TV cable run',
        alt: 'A technician on a stepladder holding a cable near a wall',
        caption: 'Illustration of the cable run to the dining-area TV’s new location.',
      },
    ],
    outcome: {
      heading: 'Two visits documented and signed off',
      body: 'I documented the replacement cabling, the lines I moved directly to the switch, and the new TV cable run. The site contact signed the service release for the on-site work.',
    },
    reflection: 'I documented each change by connection so Level 2 could see which wiring I replaced and which lines I moved directly to the switch.',
  },
};

export const dynamicInfotechProjects = [retailHealthChecks, retailStorageInstallation, industrialNetworkSupport];
