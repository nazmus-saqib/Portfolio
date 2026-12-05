const retailRole = 'Field Technician, Level 1';
const imageDirectory = '/projects/dynamic-infotech';
const originalPhoto = 'Work-order photo';
const croppedPhoto = 'Work-order photo · Cropped';
const redactedPhoto = 'Work-order photo · Cropped, label obscured';

const retailImage = `${imageDirectory}/retail-charging-docks.webp`;
const storageImage = `${imageDirectory}/storage-drive-bays.webp`;
const industrialImage = `${imageDirectory}/field-cabling-tools.webp`;

const retailHealthChecks = {
  id: 'retail-health-checks',
  title: 'Retail technology health checks',
  category: 'Field service · Retail technology',
  storyType: 'field-service',
  company: 'Dynamic Infotech · Canada',
  collaboration: 'Onsite support with store and remote teams',
  summary: 'I checked store equipment over several visits, tested fixes with staff, and handed open issues back to support.',
  role: retailRole,
  tools: ['Equipment health checks', 'Fault isolation', 'Store-led verification', 'Service handoff'],
  image: retailImage,
  accent: '#EAF6FD',
  featured: false,
  richCaseStudy: {
    coverCaption: 'Equipment checks and service handoff',
    lead: 'I checked checkout terminals, label printers, charging stations, and staff devices while the store was preparing to open or serving customers. One checkout fault was intermittent, so I worked with the manager to recreate the conditions under which it had failed.',
    facts: [
      { label: 'Role', value: retailRole },
      { label: 'Setting', value: 'Several visits to a retail store' },
      { label: 'Scope', value: 'Checkout equipment, printers, chargers, and staff devices' },
      { label: 'Worked with', value: 'Store staff, service desk, and remote technical support' },
    ],
    context: {
      heading: 'Find the fault without getting in the way of store operations',
      body: [
        'The visits combined routine checks with troubleshooting reported problems. Some devices passed their checks, while others needed onsite attention, remote support, or replacement parts.',
        'I confirmed access and priorities with the manager and worked around store activity. When troubleshooting took longer than the scheduled visit, I requested more time so I could finish the checks.',
      ],
    },
    contribution: {
      items: [
        'Checked checkout devices, label printers, charging stations, staff communications equipment, and office peripherals.',
        'Compared devices with working equipment where that helped narrow down the cause, and brought in remote support when needed.',
        'Retested equipment with store staff and left the service desk with the results and any open replacement requests.',
      ],
    },
    sectionTitles: {
      process: 'From the first check to the service handoff',
      challenges: 'Two problems that needed different checks',
      showcase: 'Field work in pictures',
      productDetails: 'What the checks showed',
    },
    sectionLabels: { process: 'Field workflow', challenges: 'Troubleshooting', productDetails: 'Verification' },
    navigationLabels: { process: 'Field workflow', challenges: 'Troubleshooting', productDetails: 'Verification' },
    processNote: 'Select a step to see what I did and what it told the store or support team.',
    process: [
      {
        stage: 'Agree what to check first',
        activity: 'I checked in with the manager and service desk, confirmed where to find the equipment, and agreed on priorities around store operations.',
        output: 'A visit plan that reflected what the store needed to use first.',
      },
      {
        stage: 'Narrow down the fault',
        activity: 'I tested the reported symptom and compared devices with working equipment where possible. I brought in remote support when its help was needed to diagnose a fault or make a fix.',
        output: 'A clearer picture of what could be fixed onsite and what needed follow-up.',
      },
      {
        stage: 'Test the original task again',
        activity: 'I asked staff to repeat the task that had failed. For the intermittent checkout issue, the manager waited for the same idle period before running another transaction.',
        output: 'A store-led retest under conditions that matched the reported issue.',
      },
      {
        stage: 'Leave a clear service record',
        activity: 'Before I left, I went over the completed checks, remaining issues, and replacement requests with store staff and the service desk.',
        output: 'A record of the visit and the items still open with support.',
      },
    ],
    challenges: [
      {
        title: 'A checkout fault that could disappear during testing',
        detail: 'The problem had appeared when checkout equipment was used after an idle period. An immediate transaction could miss the condition the manager had reported.',
        response: 'I used that detail in the retest. The manager waited, ran a transaction, and helped confirm how the equipment behaved at the end of the visit.',
      },
      {
        title: 'Several label printers needed different responses',
        detail: 'The printer checks surfaced print-quality problems, charging problems, and battery warnings.',
        response: 'I worked with remote support on the print and charging faults. I recorded warnings on two other units as open replacement items.',
      },
    ],
    showcase: [
      {
        image: retailImage,
        title: 'Mobile charging docks',
        alt: 'Two black charging docks with power leads on a work surface',
        caption: 'After the power lead was reconnected, I checked that both docks worked.',
        basis: croppedPhoto,
      },
      {
        image: `${imageDirectory}/retail-label-printer-feed.webp`,
        title: 'Label printer feed',
        alt: 'Blank orange labels at the feed opening of a label printer',
        caption: 'I checked print output and charging separately so support could see which units needed follow-up.',
        basis: croppedPhoto,
      },
      {
        image: `${imageDirectory}/retail-receipt-printer.webp`,
        title: 'Checkout receipt printer',
        alt: 'Close-up of the receipt printer’s status lights and paper exit',
        caption: 'Receipt-printer controls photographed during the checkout equipment visit.',
        basis: croppedPhoto,
      },
      {
        image: `${imageDirectory}/retail-charging-adapter.webp`,
        title: 'Checkout charging adapter',
        alt: 'A blue-gloved hand holds the connector end of a charging adapter',
        caption: 'I checked this adapter while troubleshooting a checkout tablet. Replacement remained with support.',
        basis: croppedPhoto,
      },
    ],
    evidenceIntro: 'Examples drawn from the visit notes.',
    productDetails: {
      areas: [
        { title: 'Charging stations', body: 'I found a disconnected power lead on one charging dock. After it was reconnected, I checked that both docks worked.' },
        { title: 'Label printers', body: 'I tested eight label printers. With remote support, I addressed a print-quality fault and a charging fault. Two other units with battery warnings went to support for replacement follow-up.' },
        { title: 'Checkout terminals', body: 'Store staff ran transactions after troubleshooting. I recorded checkout items that still needed replacement and shared them with support.' },
      ],
    },
    outcome: {
      heading: 'Working equipment checked onsite, with replacements still open',
      body: 'Onsite retests confirmed that some charging, printing, and checkout problems had cleared. I sent the store and service teams the results and identified the replacement items that still needed attention.',
    },
    reflection: 'Repeating the task under the same conditions made the checkout check more useful. I’d carry that through to any handoff by documenting the original symptom, how we tested it again, and what still needs service.',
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
