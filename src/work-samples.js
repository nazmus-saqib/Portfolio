import { bindSupplierDecision, supplierOptions } from './job-simulator.js';

const paths = {
  field: 'M3 4h18v6H3z M3 14h18v6H3z M6 7h1 M6 17h1 M11 7h7 M11 17h7',
  projects: 'M9 5V3h6v2 M6 5h12v16H6z M9 10l1 1 2-2 M14 10h1 M9 15l1 1 2-2 M14 15h1',
  tools: 'M3 6h18v14H3z M8 6V3h8v3M3 11h18M9 10v3M15 10v3',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  supplier: 'M3 7h18v14H3z M8 7V3h8v4 M3 12h7m4 0h7 M10 11h4v3h-4z',
  site: 'M3 21V5l11-2v18M14 9h7v12H2 M7 9h3 M7 13h3 M7 17h3 M17 12v1 M17 16v1',
  down: 'm6 9 6 6 6-6',
  ready: 'm5 12 4 4 10-10',
  hold: 'M9 6v12 M15 6v12',
};

const icon = key => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
const disclosure = (id, symbol, title, content) => `
  <details class="work-sample" id="${id}">
    <summary>${icon(symbol)}<span>${title}</span>${icon('down')}</summary>
    <div class="ws-body">${content}</div>
  </details>`;

const stages = [
  {
    id: 'hold', short: 'Quoted', name: 'Hold / Quoted',
    action: 'I clarify the brief, specifications, quantities and deadline. I compare supplier quotes, negotiate prices and send options with pickup, delivery and design estimates as needed.',
    guard: 'Details missing? I ask. If the timeline is tight, I call the client for the event date so I know exactly how many days I have.',
    owner: 'I recommend a supplier to management. The client chooses an option.',
    next: 'Send the quote for client approval.',
    rush: {
      action: 'I call the client for the event date, check supplier availability and show rush charges separately in the quote.',
      guard: 'I check the event time and supplier cutoff before promising a rush delivery.',
      next: 'Get a decision before the supplier’s cutoff.',
    },
    issue: ['unavailable', 'An Item Is Unavailable', 'I compare alternatives on price, specifications and lead time. I ask the client to approve any substitution.'],
    template: ['quote', 'Quote Template', '100 promotional items × $4.50 = $450. Pickup included. Local delivery adds $35. Estimated completion in five business days after artwork approval.'],
  },
  {
    id: 'processing', short: 'Order', name: 'Order Processing',
    action: 'After quote approval, I reconfirm timing with the supplier. I brief the designer and take revisions back to the client for approval.',
    guard: 'I hold the order until the client approves the artwork and delivery plan.',
    owner: 'The client signs off on the final design.',
    next: 'Release the approved files and specifications.',
    rush: {
      action: 'I confirm the design deadline with the client and designer. If courier transit is too slow, I check local same-day delivery.',
      next: 'Confirm the handoff time before releasing the files.',
    },
    issue: ['order-change', 'The Client Changes the Order', 'I confirm the new scope, revise the price and timing, and get approval before changing the supplier’s instructions.'],
    template: ['artwork', 'Artwork Setup Guide', 'Version 2 · Dimensions, bleed and quantity checked. Client approval pending. Keep this version on hold.'],
  },
  {
    id: 'production', short: 'Production', name: 'Production',
    action: 'I send the approved artwork, quantities and specifications to the selected supplier. I record the commitment and risks in Trello.',
    guard: 'I get the supplier’s commitment before I confirm the production schedule.',
    owner: 'The supplier confirms the schedule.',
    next: 'Log the promised finish time and follow up.',
    rush: {
      action: 'I flag the Trello card as urgent and check that the supplier has the final artwork and can meet the rush cutoff.',
      next: 'Check progress before the pickup window closes.',
    },
    issue: ['price-change', 'A Supplier Raises the Price', 'I compare the new price with the approved quote and negotiate alternatives. I flag the difference to management before committing.'],
    template: ['trello', 'Trello', 'Job A01 · 100 items · Design approved. Supplier confirmation pending. I’ll call by noon and record the agreed finish time.'],
  },
  {
    id: 'finishing', short: 'Finishing', name: 'Finishing',
    action: 'I check the supplier portal or call to confirm progress. I record remaining touch-ups and the expected finish time.',
    guard: 'If a correction could delay pickup, I check how long the supplier needs and update the client.',
    owner: 'The supplier completes the corrections.',
    next: 'Confirm the entire order is ready.',
    rush: {
      action: 'I call the supplier to check remaining work against the pickup time and flag delays to the client and delivery partner.',
    },
    issue: ['vendor-error', 'A Supplier Makes an Error', 'I compare the item with the approved order, document the difference, agree on corrective work with the supplier and update the client.'],
    template: ['email', 'Email Templates', 'Could you confirm when all 100 items will be ready for collection and flag any corrections that might delay pickup?'],
  },
  {
    id: 'delivery', short: 'Ready', name: 'Ready for Delivery or Pickup',
    action: 'Once the supplier confirms completion, I send the client pickup instructions, a delivery window or tracking numbers.',
    guard: 'I confirm that the client received the order, even when tracking shows delivery.',
    owner: 'The client or delivery partner collects the order.',
    next: 'Record collection and receipt separately in Excel.',
    rush: {
      action: 'I confirm the supplier’s release time, arrange local pickup and give the client the expected arrival time.',
      guard: 'I check the pickup time against the event start so I can arrange a faster delivery if needed.',
    },
    issue: ['deadline', 'The Deadline Is at Risk', 'I check rush production and local delivery options. I escalate added costs to management and seek approval on any revised client quote.'],
    template: ['excel', 'Excel Delivery Log', 'Order A01 · Ready at 1 pm · Collected at 2 pm · Receipt pending. Confirm delivery with the client.'],
  },
  {
    id: 'invoicing', short: 'Invoice', name: 'Invoicing',
    action: 'I check quantity, sell price and delivery charges on the card. Accounts can invoice the client at any stage once those details are complete.',
    guard: 'I use the “Missing info” label to prevent invoicing until the order details are complete.',
    owner: 'Accounts issues the client invoice.',
    next: 'Record the invoice status in Trello.',
    issue: ['invoice', 'A Supplier Invoice Differs', 'I match the bill to the supplier quote and order, then ask the supplier to clarify any discrepancy with Accounts involved.'],
    template: ['wave', 'Wave', 'Agreed cost $800 · Supplier bill $850 · Difference $50. Ask the supplier to confirm the extra charge.'],
  },
  {
    id: 'payable', short: 'Payment', name: 'Payment Follow-Up',
    action: 'I email clients about outstanding balances. Accounts records incoming payments and handles supplier bills separately.',
    guard: 'I check for disputes or unconfirmed payments with Accounts before contacting the client.',
    owner: 'Accounts reconciles payments.',
    next: 'Pass client replies to Accounts for verification.',
  },
];

function examples([id, title, description], [tool, name]) {
  return `<div class="ws-examples">
    <details class="ws-example" data-work-issue="${id}">
      <summary><span><small>Exception</small>${title}</span>${icon('down')}</summary>
      <p>${description}</p>
    </details>
    <a class="ws-tool-link" data-tool="${tool}" href="./?project=identify#template-${tool}">
      <span><small>View Sample</small>${name}</span>${icon('down')}
    </a>
  </div>`;
}

// Every stage points to a single shared preview, also browsable by tool.
function toolsHTML() {
  const previews = new Map(stages.filter(s => s.template).map(({template:[id,title,text]}) => [id,
    `<details class="ws-example" id="template-${id}" data-work-template="${id}">
      <summary>${title}${icon('down')}</summary><p>${text}</p>
    </details>`]));
  return `<details class="work-sample" id="identify-templates" open>
    <summary>${icon('tools')}<span>Templates and Tools I Use</span>${icon('down')}</summary>
    <div class="ws-body">
      <p>These examples use fictional project details.</p>
      ${['trello','excel','wave','quote','artwork','email'].map(id => previews.get(id)).join('')}
    </div>
  </details>`;
}

// The service path follows the register incident documented in the retail health check.
const fieldStages = [
  {
    id:'scope', short:'Scope', name:'Review the Work Order',
    action:'I confirm what needs to go live, which devices are involved and how site staff will check that everything works.',
    guard:'If the equipment list and site request differ, I check with dispatch before the visit.',
    owner:'I clarify the scope with dispatch and the site contact.',
    next:'Confirm the visit and the equipment list.',
    service:{
      name:'Define the Fault',
      action:'I ask staff what stopped working, when it last worked and whether other devices have the same problem.',
      guard:'I confirm which device is affected so I can focus the visit on the right equipment.',
      owner:'I confirm the symptoms with the person who reported them.',
      next:'Agree on the priority and a time to investigate.',
    },
  },
  {
    id:'access', short:'Access', name:'Coordinate Site Access',
    action:'I confirm the arrival time, who can let me into the equipment area and when remote support can join the installation.',
    guard:'I check that someone can let me in and that the support team is available during the visit.',
    owner:'I coordinate the visit with dispatch and site staff.',
    next:'Confirm access before starting work.',
    service:{
      action:'I agree with the site contact on when I can take the affected device out of use and who can help me test it.',
      guard:'I agree on a service window with staff before disconnecting equipment they depend on.',
    },
  },
  {
    id:'inspect', short:'Inspect', name:'Check the Equipment',
    action:'I match the equipment to the work order, check power and cabling, and confirm which network connections the installation needs.',
    guard:'I flag any missing part or unavailable connection before I disconnect existing equipment.',
    owner:'I report gaps to dispatch and the support team.',
    next:'Confirm the installation can proceed.',
    service:{
      name:'Reproduce the Issue',
      action:'I check power, cabling and device status, then compare the affected unit with one that works. I also check for wear and loose connections during routine maintenance.',
      guard:'If the issue only occurs after a period of inactivity, I repeat the check after the device sits idle.',
      owner:'I repeat the test under the conditions staff described.',
      next:'Narrow the problem to the device, connection or network.',
    },
  },
  {
    id:'install', short:'Install', name:'Install the Hardware',
    action:'I fit and connect the hardware, from a switch in a network rack to a checkout terminal on the sales floor. I keep track of which cable serves each device.',
    guard:'If a cable or port differs from the plan, I verify the connection with remote support first.',
    owner:'I confirm the correct connection with remote support.',
    next:'Check power and network connectivity.',
    service:{
      id:'isolate', short:'Isolate', name:'Test One Component at a Time',
      action:'I change one variable and repeat the test. When a register stayed offline with a working Ethernet cable, I checked its adapter next.',
      guard:'When several components could cause a fault, I test them individually before replacing anything.',
      owner:'I record what each test rules out.',
      next:'Choose a repair or escalate with the test results.',
    },
  },
  {
    id:'connect', short:'Connect', name:'Bring the Equipment Online',
    action:'I work with remote support to register devices and confirm each one is reachable. If a link fails, I trace the physical connection and share my findings with Level 2.',
    guard:'If the device has power but stays offline, I verify the link before handing it over.',
    owner:'I check the hardware while Level 2 checks the network.',
    next:'Confirm connectivity before functional testing.',
    service:{
      id:'resolve', short:'Resolve', name:'Repair or Escalate',
      action:'I handle fixes within the work order. For the offline register, I replaced the Ethernet adapter and restarted the unit. If a fault needs remote changes, I bring in Level 2.',
      guard:'I check whether a repair needs a spare part or remote access before committing to a fix.',
      owner:'I coordinate the next step with Level 2 and the site lead.',
      next:'Repeat the original task after the repair.',
    },
  },
  {
    id:'verify', short:'Verify', name:'Verify Service With Staff',
    action:'I test the installed equipment with the people who use it. For a wireless access point, that means checking coverage where staff actually work.',
    guard:'I verify that staff can complete their usual tasks after the equipment comes online.',
    owner:'I repeat the check with site staff and remote support.',
    next:'Record the result and any remaining work.',
    service:{
      name:'Test the Full Transaction',
      action:'After the register came back online, I ran a checkout test and checked that the cash drawer opened. I needed to see the full transaction work.',
      guard:'I check the connected equipment as well as the register before I close the incident.',
      next:'Confirm the original problem is resolved.',
    },
  },
  {
    id:'handoff', short:'Handoff', name:'Document the Handoff',
    action:'I record the equipment, changes and test results in the service report. I review the outcome with the site contact and confirm who will handle any open issue.',
    guard:'I confirm who will follow up on each outstanding issue before leaving the site.',
    owner:'I coordinate sign-off with site staff and update dispatch.',
    next:'Submit the report and flag any follow-up visit.',
  },
];

const tracks = {
  field: {
    id:'field-workflow', detail:'field-workflow-detail', title:'Field Services', employer:'Dynamic Infotech',
    stages:fieldStages, modes:[['deployment','Install'],['service','Service']],
    controls:'Visit Type', steps:'Field Service Stages', marker:'Work Order', status:'On-Site Support',
  },
  agency: {
    id:'identify-workflow', detail:'workflow-detail', title:'Project Coordination', employer:'Identify BDA',
    stages, modes:[['regular','Regular Job'],['rush','Rush Job']],
    controls:'Order Type', steps:'Trello Stages', marker:'Job Card', status:'Tracked in Trello',
  },
};

function stageData(stage, mode) {
  return { ...stage, ...stage[mode] };
}

function stageHTML(track, index, mode) {
  const { name, action, guard, owner, next, issue, template } = stageData(track.stages[index],mode);
  return `<div class="ws-stage">
      <p class="ws-kicker">Stage ${index + 1} of ${track.stages.length}</p>
      <div class="ws-stage-heading">
        <h4 data-workflow-title>${name}</h4>
        ${mode === 'rush' ? '<span class="ws-rush-tag" data-workflow-rush-tag>Rush Job</span>' : ''}
      </div>
      <dl>
        <div class="ws-guard"><dt>Risk Guard</dt><dd>${guard}</dd></div>
        <div class="ws-action-copy"><dt>What I Do</dt><dd>${action}</dd></div>
        <div class="ws-owner"><dt>Who Acts</dt><dd>${owner}</dd></div>
        <div class="ws-next"><dt>Next Action</dt><dd>${next}</dd></div>
      </dl>
    </div>
    ${issue ? examples(issue,template) : ''}`;
}

function processHTML(key, footer = '') {
  const track = tracks[key];
  const mode = track.modes[0][0];
  return `<section id="${track.id}" class="work-sample ws-process" data-process="${key}" aria-labelledby="${track.id}-heading">
    <div class="ws-body">
      <header class="ws-heading">
        ${icon(key==='field'?'field':'projects')}
        <h3 id="${track.id}-heading">${track.title}<span>${track.employer}</span></h3>
      </header>
      <div class="ws-controls">
        <div role="group" class="ws-modes" aria-label="${track.controls}">
          ${track.modes.map(([value,label])=>`<button type="button" data-workflow-mode="${value}" aria-pressed="${value===mode}">${label}</button>`).join('')}
        </div>
        <button type="button" data-workflow-play aria-controls="${track.detail}">Play</button>
        <span class="ws-status">${track.status}</span>
      </div>
      <span class="ws-announcement" role="status" aria-atomic="true"></span>
      <div class="ws-timeline" aria-hidden="true">
        <div class="ws-progress"></div><span>${track.marker}</span>
      </div>
      <div class="ws-steps" role="group" aria-label="${track.steps}">
        ${track.stages.map(({id,short},i)=>`<button type="button" data-workflow-stage="${id}" aria-controls="${track.detail}"${i===0?' aria-current="step"':''}>
          <span>${i+1}</span>${short}</button>`).join('')}
      </div>
      <div id="${track.detail}" data-workflow-detail>${stageHTML(track,0,mode)}</div>
      ${footer}
    </div>
  </section>`;
}

export function fieldWorkflowHTML() {
  return processHTML('field');
}

export function workflowHTML() {
  return processHTML('agency', `<p class="ws-caption">I move the Trello card as each stage clears. The final column is Accounts Payable.</p>
    <div class="ws-update" id="management-updates">
      <p class="ws-kicker">Fictional Management Update</p>
      <p>Artwork approval is pending. Management needs to decide by noon whether to reserve a rush slot. I’ll confirm the client’s decision and report back at 1 pm.</p>
    </div>`) + toolsHTML();
}

export function simulatorHTML() {
  return disclosure('supplier-decision', 'supplier', 'Try a Supplier Decision',
    `<div data-job-content>${supplierOptions()}</div>`);
}

export function readinessHTML() {
  return disclosure('deployment-readiness', 'site', 'Fictional Work Sample — Store Deployment Readiness', `
    <p class="ws-kicker">Fictional Scenario · Two Stores</p>
    <h3>Which Visit Can Go Ahead?</h3>
    <div class="ws-sites">
      <div>
        <h4>Site A <span>${icon('ready')} Ready</span></h4>
        <p>Access and equipment confirmed. Keep the appointment and send arrival details to the technician.</p>
      </div>
      <div>
        <h4>Site B <span>${icon('hold')} Hold</span></h4>
        <p>Equipment confirmed, but there’s no access contact. Hold dispatch and propose tomorrow morning, pending confirmation.</p>
      </div>
    </div>
    <dl class="ws-facts">
      <div><dt>Escalation Owner</dt><dd>The deployment coordinator asks the store manager for a named contact and access window.</dd></div>
      <div><dt>Next Update</dt><dd>At 2 pm today, confirm a new slot with dispatch or keep Site B on hold.</dd></div>
      <div><dt>Acceptance Check</dt><dd>After installation, test checkout with store staff and record sign-off or outstanding faults.</dd></div>
    </dl>`);
}

// Starting another workflow pauses the current one at its existing stage.
let pauseActiveWorkflow;
export function pauseWorkflows() {
  pauseActiveWorkflow?.();
}

function bindWorkflow(sample) {
  const track = tracks[sample.dataset.process];
  const play = sample.querySelector('[data-workflow-play]');
  const announcement = sample.querySelector('.ws-announcement');
  const steps = [...sample.querySelectorAll('[data-workflow-stage]')];
  const timeline = sample.querySelector('.ws-timeline');
  const detail = sample.querySelector('[data-workflow-detail]');
  const last = steps.length - 1;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let mode = track.modes[0][0], index = 0, timer;
  let hoverPaused = false;

  function select(nextIndex, nextMode = mode) {
    index = nextIndex;
    if (mode !== nextMode) {
      mode = nextMode;
      sample.querySelectorAll('[data-workflow-mode]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.workflowMode===mode)));
      steps.forEach((button,i)=>{
        const {id,short} = stageData(track.stages[i],mode);
        button.dataset.workflowStage = id;
        button.lastChild.textContent = short;
      });
    }
    steps.forEach((button,i)=>{
      if (i === index) button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
    });
    timeline.style.setProperty('--step',index);
    detail.innerHTML = stageHTML(track,index,mode);
    announcement.textContent = `Stage ${index+1} of ${steps.length}. ${detail.querySelector('h4').textContent}`;
  }

  function pause() {
    clearInterval(timer);
    timer = null;
    play.textContent = 'Play';
    if (pauseActiveWorkflow === pause) pauseActiveWorkflow = null;
    announcement.setAttribute('aria-live','polite');
  }
  function start() {
    if (timer) return;
    pauseWorkflows();
    pauseActiveWorkflow = pause;
    play.textContent = 'Pause';
    // Announce manually selected stages only.
    announcement.setAttribute('aria-live','off');
    timer = setInterval(()=>select((index + 1) % steps.length),6000);
  }

  sample.addEventListener('pointerenter',event=>{
    if (event.pointerType==='touch' || event.buttons || reduced.matches || hoverPaused ||
        play.matches(':hover') || detail.matches(':focus-within') || detail.querySelector('details[open]')) return;
    start();
  });
  reduced.addEventListener('change',()=>{ if (reduced.matches) pause(); });
  sample.addEventListener('click',event=>{
    const button = event.target.closest('button');
    if (button === play) {
      hoverPaused = !!timer;
      if (timer) pause();
      else start();
      return;
    }
    if (button?.matches('[data-workflow-mode],[data-workflow-stage]')) {
      // Give a manually chosen step its full reading time before advancing.
      const resume = timer && !reduced.matches;
      pause();
      if (button.dataset.workflowMode) select(index, button.dataset.workflowMode);
      else select(steps.indexOf(button));
      if (resume) start();
      return;
    }
    if (detail.contains(event.target) && event.target.closest('summary,a')) pause();
    const link = event.target.closest('[data-tool]');
    if (link) {
      // On Home, the link opens Identify. On the role, open its sample in place.
      const tools = sample.parentElement.querySelector('#identify-templates');
      if (!tools || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const preview = tools.querySelector(link.hash);
      tools.open = true;
      preview.open = true;
      preview.querySelector('summary').focus({preventScroll:true});
      preview.scrollIntoView({block:'nearest'});
      return;
    }
  });
  sample.addEventListener('keydown',event=>{
    const button = event.target.closest('[data-workflow-stage]');
    if (!button) return;
    const i = steps.indexOf(button);
    const positions = {ArrowRight:i+1, ArrowLeft:i-1, Home:0, End:last};
    if (!Object.hasOwn(positions,event.key)) return;
    event.preventDefault();
    pause();
    select((positions[event.key]+steps.length)%steps.length);
    steps[index].focus();
  });
  detail.addEventListener('focusin',pause);
}

const bindings = new WeakSet();

export function initSamples(root) {
  for (const sample of root.querySelectorAll('.work-sample')) {
    if (bindings.has(sample)) continue;
    if (sample.dataset.process) bindWorkflow(sample);
    if (sample.id === 'supplier-decision') bindSupplierDecision(sample);
    bindings.add(sample);
  }
}
