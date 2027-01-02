// Section and task IDs double as public bookmarks from the earlier portfolio.
// Keep the client-neutral text independent of the original photo galleries.
function caseStudy({ id, title, summary, opening, decision, verification, notes, sample }) {
  const field = Boolean(notes);
  const prefix = `${field ? 'case' : 'coordination'}-${id}`;
  const { entries, title: detailTitle } = notes ?? sample;
  const detail = field
    ? `<ol class="fd-notes" role="list">${entries.map(([key, label, text]) => `
        <li id="${prefix}-task-${key}" tabindex="-1">
          <h3 id="${prefix}-task-${key}-heading">${label}</h3>
          <p>${text}</p>
        </li>`).join('')}</ol>`
    : `<p class="fd-source">Reconstructed Example With Fictional Values</p>
       <dl class="fd-template">${entries.map(([label, text]) => `
         <div><dt>${label}</dt><dd>${text}</dd></div>`).join('')}</dl>`;

  const section = (suffix, [heading, ...paragraphs]) => `
    <section id="${prefix}-${suffix}" tabindex="-1" aria-labelledby="${prefix}-${suffix}-heading">
      <h2 id="${prefix}-${suffix}-heading">${heading}</h2>
      ${paragraphs.map((text, index) => `<p${suffix === 'brief' && index === 0 ? ` id="${prefix}-constraints" tabindex="-1"` : ''}>${text}</p>`).join('')}
    </section>`;

  return {
    id,
    title,
    summary,
    role: field ? 'Field Technician, Level 1 · Dynamic Infotech' : 'Project Coordinator · Identify BDA',
    body: `<div class="fd-study">
      ${section('brief', opening)}
      ${section(field ? 'coordination' : 'actions', decision)}
      ${section(field ? 'deliverables' : 'result', verification)}
      <details id="${prefix}-${field ? 'process' : 'templates'}">
        <summary>${detailTitle}</summary>
        ${detail}
      </details>
    </div>`,
  };
}

const diary = [
  ['day-1', 'Day 1 · Headsets and Radios',
    'I checked charging, microphones and speakers. I set aside several faulty headsets and one radio, cleaned the dock and passed replacement instructions to the store manager. I kept dispatch informed.'],
  ['day-2', 'Day 2 · Charging Docks and Printers',
    'I reconnected a loose power cable and verified both docks. Four of eight label printers had faults. Store Support helped resolve two and logged battery requests for the other two. I also checked the office computers and ran a colour test print.'],
  ['day-3', 'Day 3 · Desk and Handheld Phones',
    'I tested calls, hold, park and transfer on the desk phone. One of eight handhelds needed activation. With Store Support’s help, I activated the phone app and confirmed calls with staff.'],
  ['day-4', 'Day 4 · Wi-Fi Coverage',
    'After staff reported weak coverage, I worked through the initial checks with Store Support and escalated the issue. Network Support resolved it. Store staff and I verified coverage across the store.'],
  ['day-5', 'Day 5 · Handheld Inventory',
    'I tested buttons, apps and battery swaps. With Store Support, I confirmed that every handheld was reporting in the inventory system and returned the spare batteries to the dock.'],
  ['day-6', 'Day 6 · Payment Terminals',
    'I checked the terminal model and pairing instructions, then followed up by phone and email during a connection outage. Store Support confirmed closure once payments and receipt printing worked again.'],
  ['day-7', 'Day 7 · Intermittent Faults',
    'I tested the registers after restart and after idle time. Swapping chargers pointed to a charging adapter and stand fault. A scanner from another register also failed at this checkout. I sent photos to Store Support, who ordered a replacement stand.'],
  ['day-8', 'Day 8 · Offline Register',
    'After the cable swap failed, I replaced the Ethernet adapter, restarted the register and tested a full checkout. I also checked three printer batteries, ran test prints and followed up on the replacement stand.'],
  ['day-9', 'Day 9 · Replacement Stand',
    'I installed the new stand and checkout unit. Store management verified a test transaction and took the original equipment.'],
  ['day-10', 'Day 10 · Scanner and Device Checks',
    'I sent Store Support the tablet health report, flagged a missing secondary connection and reset the scanner after moving its cable. Support confirmed the scanner worked and the connection was stable. Staff verified the reinstalled inventory app.'],
  ['day-11', 'Day 11 · Network Equipment',
    'I installed a switch and organized the rack cabling.'],
];

export const fieldCases = [
  caseStudy({
    id: 'suzy-store-setup-lime-ridge-mall',
    title: 'Retail POS Setup',
    summary: 'I connected three registers in two days with Store Tech Support and restored the extender signal with remote Level 2 support.',
    opening: [
      'A Two-Day Installation',
      'I installed a switch, router and backup power for a retail store. Each point-of-sale register needed network registration, and the extender showed no signal during setup.',
    ],
    decision: [
      'Getting the Extender Back Online',
      'I worked through register setup with Store Tech Support. For the missing signal, I checked the equipment on site while a Level 2 technician helped troubleshoot the connection remotely.',
    ],
    verification: [
      'What I Verified',
      'I confirmed that each register had joined the store network and that the extender was back online. I also set up the office computer, printer and phones.',
    ],
    notes: {
      title: 'Installation Notes',
      entries: [
        ['pos-and-extender', 'Checkout', 'I checked two things separately. Did each register join the network? Was the extender online?'],
        ['switch-and-router', 'Network Rack', 'I fitted the battery backup, router and switch alongside the communications equipment.'],
        ['workstation-and-phones', 'Office', 'I connected the manager’s workstation and printer, then installed the store telephones.'],
        ['cctv-and-counter', 'Additional Equipment', 'I set up the store’s audio amplifier during the same visit.'],
      ],
    },
  }),
  caseStudy({
    id: 'retail-health-checks',
    title: 'Checkout Restored',
    summary: 'After a cable swap failed, I replaced the Ethernet adapter, restarted the register and verified a full checkout.',
    opening: [
      'Testing the Full Checkout',
      'I was the sole field technician at one store over 11 on-site days. When a register went offline, I tested a replacement cable first. The fault persisted, so I changed the adapter and restarted the register.',
      'Getting back online was the first check. I ran a full checkout to confirm that the cash drawer worked too.',
    ],
    decision: [
      'A Separate Payment Outage',
      'Payment terminals displayed “Lane Closed.” I checked the model and pairing instructions. Store Support identified a secondary connection outage and escalated it to Network Support.',
      'I followed up until payments and receipt printing worked again. Store Support confirmed the incident could close.',
    ],
    verification: [
      'Verifying a Replacement Stand',
      'For a charging fault, I swapped chargers and sent the results to Store Support. They ordered a replacement stand. I installed it with the checkout unit, and store management confirmed a test transaction.',
    ],
    notes: { title: 'Field Diary · 11 Days at One Store', entries: diary },
  }),
  caseStudy({
    id: 'industrial-network-support',
    title: 'Network Fault Tracing and Site Sign-Off',
    summary: 'With remote Level 2 support, I moved three connections to a switch and obtained site sign-off on the documented changes.',
    opening: [
      'Two Inactive Ethernet Lines',
      'I was the only technician on site during a two-day industrial service visit. The client’s remote Level 2 team and I traced two lines with no signal. We agreed to replace affected wiring, and I installed a new Ethernet cable and RJ45 wall jack.',
    ],
    decision: [
      'A Separate Patch Panel Fault',
      'When a workstation lost its connection, Level 2 and I traced the fault to the patch panel. Two more connections were affected. We agreed to bypass the panel, and I moved all three connections directly to the switch.',
    ],
    verification: [
      'Site Handoff',
      'I documented the cable run, new wall jack and connection changes. The site contact signed the service release at the end of the visit.',
    ],
    notes: {
      title: 'Field Notes',
      entries: [
        ['inactive-ports', 'Cable Run', 'I confirmed the lack of signal with Level 2 before we agreed to replace the wiring.'],
        ['patch-panel-bypass', 'Agreed Bypass', 'The three connections served a workstation, a dispatch desk and one additional outlet.'],
        ['new-tv', 'Service Release', 'I included a separate cable run in the work I documented for the site contact.'],
      ],
    },
  }),
];

export const deliveryCases = [
  caseStudy({
    id: 'human-appeal-ris25-promotion',
    title: 'Conference Materials',
    summary: 'I coordinated eight vendors over three weeks and helped the team resolve a backdrop issue before the booth opened.',
    opening: [
      'One Booth, Eight Vendors',
      'A conference sponsor needed branded materials for a fixed opening date. The sponsor’s event agency was my contact from the initial quote through delivery. Each vendor needed final artwork and quantities in time to produce its items.',
    ],
    decision: [
      'Getting the Right Approvals',
      'I confirmed the brief with the agency and compared local and overseas quotes. Once management selected the suppliers from the options I presented, I sent the quote to the agency.',
      'I coordinated design revisions and client approvals through the agency, checked production dates with each vendor and tracked deliveries. I kept the agency informed of outstanding decisions.',
    ],
    verification: [
      'The Wrong Frame at Setup',
      'The on-site team found the wrong frame for the backdrop. I worked with them to resolve it before opening, confirmed the client had received the materials and coordinated billing with our accounts team.',
    ],
    sample: {
      title: 'See a Sample Delivery Tracker',
      entries: [
        ['Item', 'Booth signage · 2 panels'],
        ['Approval', 'The agency has confirmed the artwork and quantities.'],
        ['Dependency', 'The supplier needs to confirm when the panels will be ready.'],
        ['Next Check', 'I’ll confirm the delivery window with the supplier by noon and update the agency.'],
      ],
    },
  }),
  caseStudy({
    id: 'invoice-investigation',
    title: 'Investigating an Invoice Discrepancy',
    summary: 'I traced two similar invoices to separate orders and gave the office administrator a written comparison.',
    opening: [
      'A Possible Duplicate Charge',
      'A client questioned two invoices with almost identical product descriptions. The office administrator needed to match each charge to the original request before following up on the balance.',
    ],
    decision: [
      'Matching Invoices to Orders',
      'I matched each invoice date to our project and order records. I compared the descriptions, quantities and specifications side by side and wrote down how the jobs differed.',
    ],
    verification: [
      'What the Administrator Confirmed',
      'The administrator used my comparison to confirm the charges covered different work and followed up with the client. I didn’t receive confirmation of payment.',
    ],
    sample: {
      title: 'See a Sample Invoice Comparison',
      entries: [
        ['Client Question', 'Did we pay twice for the same banners?'],
        ['Invoice A', 'May 6 · Order A · 2 indoor banners, 60 × 90 cm'],
        ['Invoice B', 'May 13 · Order B · 4 outdoor banners, 90 × 120 cm'],
        ['Finding', 'The dates, quantities, dimensions and materials match two distinct orders.'],
        ['Next Step', 'The administrator can share the order references with the client and check the balance.'],
      ],
    },
  }),
  caseStudy({
    id: 'change-coordination',
    title: 'Managing Project Risks and Artwork Changes',
    summary: 'I separated approved files from artwork awaiting correction and gave the supplier instructions for each item.',
    opening: [
      'A File Error and a Deadline Risk',
      'On a multi-location order, some files had incorrect dimensions or lacked bleed, the extra artwork beyond the trim line. The supplier couldn’t use those files. Waiting for all the corrections could put the event date at risk.',
    ],
    decision: [
      'Deciding What Could Proceed',
      'I flagged the affected files, requested corrections and told the supplier which items could proceed and which to hold. I documented the schedule risk in Trello, along with who needed to act next.',
    ],
    verification: [
      'Who Approves a Change',
      'I check stock, production capacity and timing with the supplier before proposing alternatives. I take pricing or priority decisions to management and obtain client approval for changes to the scope or artwork.',
    ],
    sample: {
      title: 'See a Sample Trello Note',
      entries: [
        ['Ready', 'The client approved the posters. The supplier can start production.'],
        ['On Hold', 'The banner artwork needs 3 mm of bleed. The designer is revising the file.'],
        ['Risk', 'If approval slips past noon, the supplier may miss the pickup window.'],
        ['Next Decision', 'I’ll confirm the revised timing with the supplier, then ask management to approve any rush fee.'],
      ],
    },
  }),
  caseStudy({
    id: 'supplier-coordination',
    title: 'Choosing a Supplier Under a Tight Deadline',
    summary: 'When a client reduced a rush order, I helped revise the price and obtained tracking after the client approved the new offer.',
    opening: [
      'A Smaller Order Changes the Comparison',
      'The client needed fewer promotional items for an event with a fixed date. A lower unit price might require a larger minimum order. Even with stock available, a supplier needed enough production capacity to meet the date.',
    ],
    decision: [
      'Weighing Price Against Timing',
      'I compare total cost, minimum quantities, stock, capacity and lead times in Excel. I negotiate terms and recommend feasible options to the CEO, who approves the supplier choice.',
      'While I source suppliers, I brief the designers and coordinate revisions with the client. Once the client approves the artwork, I send the supplier the final files, quantities and delivery instructions.',
    ],
    verification: [
      'The Revised Order',
      'I followed up on production and recorded the supplier’s tracking details in Trello. I couldn’t verify whether the order arrived before the event.',
    ],
    sample: {
      title: 'See a Sample Supplier Comparison',
      entries: [
        ['Requirement', '120 shirts in five days, split between two destinations.'],
        ['Supplier A', '$9 per shirt with a 200-shirt minimum. Production takes six days.'],
        ['Supplier B', '$11 per shirt for 120 units in stock. Production takes three days.'],
        ['Recommendation', 'Check both delivery windows and freight costs before recommending Supplier B to management.'],
      ],
    },
  }),
  caseStudy({
    id: 'multi-city-event',
    title: 'Coordinating Event Materials for Two Cities',
    summary: 'I kept approvals separate by city and confirmed that the supplier had the materials ready for pickup.',
    opening: [
      'Two Locations on a Short Turnaround',
      'A client needed different artwork and quantities for events in two Canadian cities. A single set of instructions could send the right design to the wrong location.',
    ],
    decision: [
      'Separating Quotes and Artwork',
      'I itemized each quote by city and deliverable. When a supplier offered a better price on one item, I shared it with the client for review.',
      'After approval, I sent each supplier the artwork, specifications and quantities for its location. I checked production progress against the agreed pickup time.',
    ],
    verification: [
      'The Last Confirmed Step',
      'The supplier confirmed that the items I tracked for both cities were ready. Collection and final receipt remained unconfirmed.',
    ],
    sample: {
      title: 'See a Sample Pickup Tracker',
      entries: [
        ['City A', '80 signs · Artwork A approved · Ready for pickup at 10 a.m.'],
        ['City B', '45 signs · Artwork B approved · Ready for pickup at 2 p.m.'],
        ['Collection', 'Awaiting confirmation from each pickup contact.'],
        ['Receipt', 'Check quantities with each event team after delivery.'],
      ],
    },
  }),
];
