const retailRole = 'Field Technician, Level 1';
const imageDirectory = '/projects/dynamic-infotech';
const originalPhoto = 'Work-order photo';
const croppedPhoto = 'Work-order photo · Cropped';
const redactedPhoto = 'Work-order photo · Cropped, label obscured';

const retailImage = `${imageDirectory}/retail-checkout-ethernet.webp`;
const storageImage = `${imageDirectory}/storage-drive-bays.webp`;
const industrialImage = `${imageDirectory}/field-cabling-tools.webp`;

const retailHealthChecks = {
  id: 'retail-health-checks',
  title: 'Retail technology health checks',
  category: 'Field service · Retail technology',
  storyType: 'field-service',
  company: 'Dynamic Infotech · Canada',
  collaboration: 'On-site work with store staff and Old Navy Support',
  summary: 'Over 11 on-site days at Old Navy in Hamilton, I checked store technology and worked with Support to bring an offline register back online.',
  role: retailRole,
  tools: ['Technology health-check checklist', 'Ethernet cable and adapter swaps', 'Comparative device testing', 'Store-led transaction tests', 'Support handoff'],
  image: retailImage,
  accent: '#EAF6FD',
  featured: false,
  richCaseStudy: {
    coverCaption: 'Checkout connectivity checks at Old Navy',
    lead: 'I spent 11 days on site at the Old Navy Canada store in Lime Ridge Mall, Hamilton, checking store technology and troubleshooting reported issues. Days 7 and 8 show how I investigated checkout problems, tested a register’s Ethernet connection with Old Navy Support, and verified the recovery with the store manager.',
    facts: [
      { label: 'Role', value: retailRole },
      { label: 'Site', value: 'Old Navy Canada, Lime Ridge Mall, Hamilton, Ontario' },
      { label: 'Duration', value: '11 on-site days' },
      { label: 'Worked with', value: 'Store manager, store staff, and Old Navy Support' },
    ],
    context: {
      heading: 'Keep checkout working during a store-wide health check',
      body: [
        'The checklist covered store networking and Wi-Fi, checkout, store IT, and customer-facing equipment. On Day 7, the manager reported a checkout station losing its connection after sitting idle and another freezing during use. On Day 8, a register showed a service unavailable error and stayed offline after my initial checks.',
        'I worked around store activity and asked the manager to verify the results with real checkout steps. Old Navy Support approved extra time on Day 7 so I could continue the checks.',
      ],
    },
    contribution: {
      items: [
        'Checked connections behind the checkout counters, from the local switch to the register tablet and peripherals.',
        'Reported the failed connection to Old Navy Support, tested the cable change they suggested, and continued with an adapter swap and restart.',
        'Had the store manager retest checkout and shared equipment replacement needs with the store and support teams.',
      ],
    },
    sectionTitles: {
      process: 'How I investigated the checkout faults',
      challenges: 'What the tests narrowed down',
      showcase: 'Field work in pictures',
      productDetails: 'Full technology checklist',
    },
    sectionLabels: { process: 'Days 7 and 8', challenges: 'Troubleshooting', productDetails: 'Scope' },
    navigationLabels: { process: 'Field workflow', challenges: 'Troubleshooting', productDetails: 'Full checklist' },
    processNote: 'Follow the two days from the first connection checks to the manager’s retest.',
    process: [
      {
        stage: 'Day 7 · Recreate the intermittent fault',
        activity: 'I inspected the connections behind two checkout stations, including the local switch, iPad, payment terminal, and scanner. After I restarted the iPads, the manager tested checkout. She repeated the test for the idle fault 15 minutes later with a full transaction.',
        output: 'Both stations worked during repeated checks. The cause of the intermittent fault remained open.',
      },
      {
        stage: 'Day 7 · Compare with working equipment',
        activity: 'I tried a working charger with the iPad and compared scanner behaviour at a working checkout. I recorded which connections the faults followed, shared an adapter photo with Old Navy Support, and flagged the charging hardware and receipt printer for follow-up.',
        output: 'Support and the store had a record of the tests and the equipment that still needed attention.',
      },
      {
        stage: 'Day 8 · Trace the offline register',
        activity: 'I checked the local switch and checkout connections, then called Old Navy Support through Zoom on a store handheld. I described the service error and swapped the Ethernet cable at their direction. The register remained offline, so I changed the Ethernet adapter and restarted it.',
        output: 'The register came back online after the adapter swap and restart.',
      },
      {
        stage: 'Day 8 · Verify checkout with the manager',
        activity: 'The manager scanned items, completed a transaction, and opened and closed the cash drawer. I recorded that the register worked during the check and tracked equipment requests separately.',
        output: 'A confirmed checkout test at handoff, with follow-up items still recorded.',
      },
    ],
    challenges: [
      {
        title: 'The cable swap left the register offline',
        detail: 'On Day 8, I checked the physical connections and tested the cable first with guidance from Old Navy Support. The same service error remained after the cable swap.',
        response: 'I changed the Ethernet adapter and restarted the register. The manager verified that checkout worked again. The visit record establishes the recovery after both actions.',
      },
      {
        title: 'A scanner worked at another checkout',
        detail: 'On Day 7, I compared the scanner with working equipment at another checkout to see whether the fault followed the device or the station.',
        response: 'The comparison pointed to the printer-side connection. I shared the finding, and receipt-printer replacement remained a follow-up with Support and the store.',
      },
    ],
    showcase: [
      {
        image: retailImage,
        title: 'Day 7 checkout Ethernet connection',
        alt: 'Blue Ethernet cable connected to checkout equipment beside two link lights',
        caption: 'I checked the physical connections behind the checkout station before restarting and retesting it.',
        basis: croppedPhoto,
      },
      {
        image: `${imageDirectory}/retail-pos-station.webp`,
        title: 'Day 7 point-of-sale station',
        alt: 'Checkout tablet with a dark screen, barcode scanner, and part of the receipt printer',
        caption: 'I inspected the tablet and connected equipment, then asked the manager to test checkout.',
        basis: redactedPhoto,
      },
      {
        image: `${imageDirectory}/retail-day8-checkout-cables.webp`,
        title: 'Day 8 cabling below the counter',
        alt: 'Blue and orange cables beneath the checkout counter',
        caption: 'I inspected the cables beneath the counter before testing the Ethernet cable and adapter at the offline register.',
        basis: croppedPhoto,
      },
      {
        image: `${imageDirectory}/retail-receipt-printer.webp`,
        title: 'Day 7 checkout receipt printer',
        alt: 'Close-up of the receipt printer’s status lights and paper exit',
        caption: 'Receipt-printer controls photographed during the checkout equipment visit.',
        basis: croppedPhoto,
      },
      {
        image: `${imageDirectory}/retail-charging-adapter.webp`,
        title: 'Day 7 checkout charging adapter',
        alt: 'A blue-gloved hand holds the connector end of a charging adapter',
        caption: 'I checked this adapter while troubleshooting a checkout tablet. Replacement remained with support.',
        basis: croppedPhoto,
      },
    ],
    evidenceIntro: 'The Day 8 checklist sets out the visit scope. The Day 7 and Day 8 notes record the tests, results, and open items described here.',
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
    reflection: 'A full transaction told us more than a network indicator alone. For intermittent problems, I also record the conditions that triggered the fault, the checks we ran, and what still needs follow-up.',
  },
};

const retailStorageInstallation = {
  id: 'retail-storage-installation',
  title: 'Retail storage installation',
  category: 'Field service · Retail equipment',
  storyType: 'field-service',
  company: 'Dynamic Infotech · Canada',
  collaboration: 'Onsite installation with remote vendor support',
  summary: 'I installed storage equipment with remote guidance and helped verify that it worked after vendor setup.',
  role: retailRole,
  tools: ['Equipment identification', 'Onsite installation', 'Remote coordination', 'Functional verification'],
  image: storageImage,
  accent: '#EAF6FD',
  featured: false,
  richCaseStudy: {
    coverCaption: 'Onsite installation and remote setup',
    lead: 'The store needed storage equipment installed and set up. Store IT helped confirm the equipment onsite, and I installed it with guidance from the vendor. The vendor handled remote configuration. Licensing was complete before the final check.',
    facts: [
      { label: 'Role', value: retailRole },
      { label: 'Setting', value: 'Retail field-service visit' },
      { label: 'Onsite scope', value: 'Identify and install the equipment and help test it' },
      { label: 'Vendor scope', value: 'Remote configuration' },
    ],
    context: {
      heading: 'Adjust the plan to the store’s setup',
      body: [
        'After locating the storage equipment, I found that the setup onsite differed from what the installation plan assumed. I raised that with store IT and the vendor and confirmed how to proceed before continuing.',
        'I carried out the onsite work under remote guidance and supplied two patch cables needed for the installation. Once the hardware was ready, the vendor could continue with its part of the work.',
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
      showcase: 'Field work in pictures',
      productDetails: 'What was checked at handoff',
    },
    sectionLabels: { process: 'Field workflow', challenges: 'Installation', productDetails: 'Verification' },
    navigationLabels: { process: 'Field workflow', challenges: 'Installation decisions', productDetails: 'Verification' },
    processNote: 'Follow the work each team needed to complete before the final check.',
    process: [
      {
        stage: 'Identify the equipment',
        activity: 'I located the unit at the store and checked the planned installation against what I found onsite.',
        output: 'The equipment identified and the difference in setup raised with store IT and the vendor.',
      },
      {
        stage: 'Confirm the local work',
        activity: 'I confirmed how to proceed with store IT and the vendor, then followed remote guidance to install the unit and supplied two patch cables.',
        output: 'The physical installation ready for the vendor.',
      },
      {
        stage: 'Hand over for remote setup',
        activity: 'I coordinated the handoff once the onsite work was complete. The vendor configured the equipment remotely, and licensing was complete before the final check.',
        output: 'Remote setup and licensing complete.',
      },
      {
        stage: 'Check operation before leaving',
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
        title: 'The work sat with different teams',
        detail: 'The equipment needed to be installed onsite before configuration and licensing could be completed.',
        response: 'I handled the local installation and coordinated with the vendor for remote setup and the final check.',
      },
    ],
    showcase: [
      {
        image: storageImage,
        title: 'Storage enclosure after installation',
        alt: 'Front of a storage enclosure with two closed drive bays',
        caption: 'The drive bays are seated after the onsite installation.',
        basis: croppedPhoto,
      },
      {
        image: `${imageDirectory}/storage-drive-tray.webp`,
        title: 'Open storage drive tray',
        alt: 'Partly extended drive tray with the drive label obscured',
        caption: 'The drive tray extends from the storage enclosure.',
        basis: redactedPhoto,
      },
      {
        image: `${imageDirectory}/storage-patch-cable.webp`,
        title: 'Patch cable',
        alt: 'A coiled network patch cable with its connector visible',
        caption: 'A patch cable from the installation record. I supplied two patch cables for the job.',
        basis: croppedPhoto,
      },
    ],
    evidenceIntro: 'The field note explains what was complete when the equipment was handed over.',
    productDetails: {
      areas: [
        { title: 'Hardware in place', body: 'I installed the storage unit onsite under remote guidance and supplied the two patch cables needed for the work.' },
        { title: 'Remote setup complete', body: 'The vendor configured the installed equipment remotely. Licensing was complete before we verified operation.' },
        { title: 'Working at the end of the visit', body: 'Operation was verified after both the onsite and remote work were complete.' },
      ],
    },
    outcome: {
      heading: 'Storage equipment working at handoff',
      body: 'The equipment was working at the end-of-visit check. That verified operation after both teams had completed their parts of the installation.',
    },
    reflection: 'When the store setup differs from the plan, a quick check with the people responsible for each part can settle how to proceed. Agreeing on the final check also gives both teams a clear point to finish.',
  },
};

const industrialNetworkSupport = {
  id: 'industrial-network-support',
  title: 'Industrial site network support',
  category: 'Field service · Industrial IT',
  storyType: 'field-service',
  company: 'Dynamic Infotech · Canada',
  collaboration: 'Documented team assignment',
  summary: 'Across two site visits, field and remote teams investigated connectivity issues, made cabling changes, and documented the work for sign-off.',
  role: 'Field service team record',
  tools: ['Remote hands coordination', 'Service reporting', 'Site handoff'],
  image: industrialImage,
  accent: '#EAF6FD',
  featured: false,
  richCaseStudy: {
    coverCaption: 'Cabling work and a signed service release',
    lead: 'At an industrial site, a field team worked with remote support to investigate lost connectivity and make cabling changes. The service report documents two visits and the site contact’s signed service release.',
    facts: [
      { label: 'Attribution', value: 'Field service team record' },
      { label: 'Setting', value: 'Industrial site' },
      { label: 'Scope', value: 'Two visits for connectivity troubleshooting and cabling work' },
      { label: 'Closeout', value: 'Documented work and signed service release' },
    ],
    context: {
      heading: 'Carry a connectivity investigation across two visits',
      body: [
        'The site needed help with inactive connections and cabling. The first visit addressed some of the cabling work. The second continued the connectivity checks and added a requested cable run.',
        'The field team handled the physical checks and cabling with remote technical guidance. The second visit combined work on the original connectivity issues with a new request from the site.',
      ],
    },
    sectionTitles: {
      process: 'The two visits and service release',
      challenges: 'What the team had to coordinate',
      showcase: 'Field work in pictures',
      productDetails: 'Who handled each part of the work',
    },
    sectionLabels: { process: 'Team workflow', challenges: 'Team coordination', productDetails: 'Team roles' },
    navigationLabels: { process: 'Visit workflow', challenges: 'Team coordination', productDetails: 'Team roles' },
    processNote: 'This sequence follows the field team’s service report.',
    process: [
      {
        stage: 'Trace inactive connections',
        activity: 'On the first visit, the field team worked with remote support to trace the affected connections and agree on cabling changes.',
        output: 'Replacement cabling and a new wall connection recorded for the first visit.',
      },
      {
        stage: 'Continue checks on the return visit',
        activity: 'On the second visit, the field team investigated additional connectivity issues and made connection adjustments with remote guidance. The team also added a cable run for a relocated display.',
        output: 'Connection adjustments and the additional cable run recorded.',
      },
      {
        stage: 'Record the work and get sign-off',
        activity: 'The team recorded the work from both visits. The site contact signed the service release.',
        output: 'A signed service release and a record of the onsite work.',
      },
    ],
    challenges: [
      {
        title: 'Field checks needed remote input',
        detail: 'The field team had access to the physical equipment and cabling. Remote support provided technical guidance during troubleshooting.',
        response: 'The teams coordinated checks and connection changes across the two visits so the findings onsite could guide the next work.',
      },
      {
        title: 'The return visit included a separate request',
        detail: 'As the team continued the connectivity investigation, the site also requested cabling for a relocated display.',
        response: 'The report records that additional cable run alongside the connection adjustments made during the second visit.',
      },
    ],
    showcase: [
      {
        image: industrialImage,
        title: 'Cabling tools and cable',
        alt: 'Cabling tools and a loop of purple network cable on a carpeted floor',
        caption: 'Hand tools and cable photographed during the field team’s onsite work.',
        basis: originalPhoto,
      },
      {
        image: `${imageDirectory}/field-data-connector.webp`,
        title: 'Preparing a data connector',
        alt: 'A hand holds a data connector with the cable wires visible',
        caption: 'Cable preparation during the field team’s onsite work.',
        basis: originalPhoto,
      },
      {
        image: `${imageDirectory}/field-installed-wall-jack.webp`,
        title: 'Installed wall jack',
        alt: 'Wall-mounted data jack with its port label obscured',
        caption: 'The team’s report documents a new wall connection as part of the cabling work.',
        basis: redactedPhoto,
      },
    ],
    evidenceIntro: 'Roles and responsibilities from the team’s service report.',
    productDetails: {
      areas: [
        { title: 'Field team', body: 'Carried out physical checks and cabling changes onsite and documented the work across both visits.' },
        { title: 'Remote support', body: 'Guided onsite troubleshooting and connection adjustments while the field team was with the equipment.' },
        { title: 'Site contact', body: 'Signed the service release for the documented onsite work.' },
      ],
    },
    outcome: {
      heading: 'Two visits documented and signed off',
      body: 'The report records replacement cabling, connection adjustments, and an added cable run across the two visits. The site contact signed the service release for that onsite work.',
    },
    reflection: 'For a job spread across more than one visit, a clear field report records what changed each time. It gives the field team, remote support, and site contact a shared record at handoff.',
  },
};

export const dynamicInfotechProjects = [retailHealthChecks, retailStorageInstallation, industrialNetworkSupport];
