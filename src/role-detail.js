import { careerStops, formatTenure } from './content.js';
import { byId, projectURL } from './library.js';
import { renderRoleContributions, activateRoleContribution } from './contribution-view.js';
import { renderCoordinationMetrics } from './profile-view.js';
import { renderManagementUpdates } from './career-context.js';
import './role-detail.css';

// Keep the long-form journey separate from the shorter Experience entries.
// The two views share company names, dates, locations, and unchanged highlights.
const details = {
  synesis: {
    role: 'UX Intern → UX Designer',
    story: 'At Synesis IT, I worked with government representatives, business analysts, designers, and developers. I wrote down what the products needed to do, presented prototypes, and helped technical teams act on feedback from usability reviews.',
    highlight: [0, 'I interned from Aug–Oct 2020 and worked as a UX designer from Nov 2020–Nov 2021.'],
  },
  iquantile: {
    role: 'UX Designer',
    story: 'At iQuantile, I designed for an organization-management tool and a healthcare initiative. I clarified what users and the business needed, brought people together to review the designs, and made revisions from their feedback.',
  },
  istoreisend: {
    role: 'UX Designer',
    employment: 'Full-Time',
    story: 'At iStoreiSend, I designed prototypes for ODIN, an internal warehouse and fulfillment system. I gathered requirements and refined the designs with business and technical teams.',
  },
  innovibiz: {
    role: 'UX Designer',
    employment: 'Part-Time',
    story: 'At Innovibiz Inc., a Toronto technology company, I helped redesign the Mid East Fashion storefront and admin panel. I worked with developers and QA to check the build against the approved designs.',
  },
  dynamic: {
    employment: 'Part-Time · Overlapping Roles',
    story: 'I confirm what the site needs and how to get access, then install or troubleshoot equipment. I document completed work, troubleshooting steps, and exceptions. I escalate unresolved issues to Level 2 support.',
    projectIds: ['suzy-store-setup-lime-ridge-mall', 'industrial-network-support', 'retail-health-checks'],
  },
  ups: {
    story: 'At The UPS Store Canada, I supported customer graphic design requests and prepared design deliverables in a retail service environment.',
  },
  identify: {
    story: 'As a project coordinator at Identify BDA, a marketing agency, I coordinate marketing and promotional projects, clarify client briefs, specifications and event deadlines, and prepare regular, rush and custom quotes. I brief designers, coordinate creative revisions from client feedback and obtain final design approvals. I compare vendor prices, capabilities, stock and lead times and select the vendor based on their commitment to the project. I discuss trade-offs with management and escalate commercial decisions when needed. I move each Trello card through seven lists as work progresses, record risks in card descriptions, and use Excel to track work and compare quotes. I follow up on production, arrange pickup or delivery, check supplier invoices and keep records ready for the accounts team, which owns invoicing and payment administration.',
    highlight: [1, 'Compare supplier quotations, capabilities, stock and lead times. Negotiate pricing, confirm delivery commitments, and select the vendor, bringing commercial trade-offs to management when needed.'],
  },
};

const projectTitles = {
  'human-appeal-ris25-promotion': 'Promotional Materials',
  'multi-city-event': 'Multi-City Events',
  'invoice-investigation': 'Invoice Discrepancy',
  'supplier-coordination': 'Supplier Coordination',
  'change-coordination': 'Project Risks & Changes',
  'identify': 'Request to Delivery',
  'retail-health-checks': 'Retail Technology Health Checks',
  'suzy-store-setup-lime-ridge-mall': 'Suzy Store Setup',
  'industrial-network-support': 'Industrial Site Network Support',
};

const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5"/></svg>';
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const selected = new Map();

export function roleDetailCopy(stop) {
  if (!stop) return stop;
  const { highlight, ...copy } = details[stop.id] || {};
  const result = { ...stop, ...copy };
  if (highlight) {
    const [index, text] = highlight;
    result.highlights = stop.highlights.map((original, i) => i === index ? text : original);
  }
  return result;
}

function roleProjects(stop) {
  const ids = stop.id === 'identify' ? [...stop.projectIds, 'identify'] : stop.projectIds;
  if (!ids.length) return '';
  const heading = `company-projects-${stop.id}`;
  return `<section class="company-projects" aria-labelledby="${heading}">
    <h3 id="${heading}">${ids.length === 1 ? 'Project' : 'Projects'} at ${esc(stop.company)}</h3>
    <div class="project-chips">${ids.map(id => {
      const title = projectTitles[id] ?? byId.get(id).title;
      return `<a href="${projectURL(id)}${id === 'identify' ? '#case-top' : ''}" class="button button-dark"><span>${esc(title)}</span>${arrow}</a>`;
    }).join('')}</div>
  </section>`;
}

export function renderRoleDetail(stop) {
  const role = roleDetailCopy(stop);
  const number = String(careerStops.findIndex(s => s.id === role.id) + 1).padStart(2,'0');
  const isIdentify = role.id === 'identify';
  return `<article class="company-card" data-stop="${role.id}" aria-labelledby="company-role">
    <div class="card-topline"><p class="eyebrow">${number} / ${esc(role.location)}</p>
      <span class="employment-type">${esc(role.employment)}</span>
    </div>
    <h2 class="company-position" id="company-role">${esc(role.role)}</h2>
    <p class="company-employer">${esc(role.company)}</p>
    <div class="job-dates"><span>${esc(role.period)}</span><span class="tenure">${formatTenure(role.start,role.end)}</span></div>
    ${roleProjects(role)}
    <div class="company-story"><h3>${esc(role.headline)}</h3><p>${esc(role.story)}</p></div>
    ${isIdentify ? renderCoordinationMetrics() : ''}
    ${renderRoleContributions(role, { selectedIndex: selected.get(role.id) ?? 0 })}
    ${isIdentify ? renderManagementUpdates() : ''}
  </article>`;
}

// Both the Home panel and the tour use -1 for About Me and 0 for the first job.
export function updateRoleNavigation(previous, next, index) {
  const focused = document.activeElement;
  previous.hidden = index < 0;
  next.hidden = index === careerStops.length - 1;
  previous.querySelector('span').textContent = index === 0 ? 'About Me' : 'Previous Role';
  next.querySelector('span').textContent = index < 0 ? 'Job Role' : 'Next Role';

  // At either end, keep keyboard focus on the remaining direction.
  if (previous.hidden && focused === previous) next.focus({preventScroll:true});
  if (next.hidden && focused === next) previous.focus({preventScroll:true});
}

export function bindRoleDetail(panel) {
  // Bind each newly rendered group only once, even when switching display modes.
  const section = panel.querySelector('[data-role-contributions]');
  if (!section || section.dataset.bound) return;
  section.dataset.bound = 'true';
  const buttons = [...section.querySelectorAll('[data-contribution-index]')];
  let hoverTimer;
  const cancelHover = () => clearTimeout(hoverTimer);
  const activate = (index, focus = false) => {
    cancelHover();
    selected.set(section.dataset.roleContributions, index);
    activateRoleContribution(section, index, { focus });
  };
  const hover = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  buttons.forEach((button, i) => {
    const isOpen = () => button.getAttribute('aria-expanded') === 'true';
    button.addEventListener('click', () => activate(isOpen() ? -1 : i));
    button.addEventListener('pointerenter', event => {
      if (!hover.matches || event.pointerType !== 'mouse' || event.buttons || isOpen()) return;
      // Give a direct click priority over the hover preview.
      cancelHover();
      hoverTimer = setTimeout(() => {
        if (button.isConnected && button.matches(':hover')) activate(i);
      }, 250);
    });
    button.addEventListener('pointerleave', cancelHover);
    button.addEventListener('pointerdown', cancelHover);
    button.addEventListener('focus', () => {
      if (button.matches(':focus-visible') && !isOpen()) activate(i);
    });
    button.addEventListener('keydown', event => {
      const count = buttons.length;
      const next = {
        Home: 0, End: count - 1, Escape: -1,
        ArrowLeft: (i + count - 1) % count, ArrowUp: (i + count - 1) % count,
        ArrowRight: (i + 1) % count, ArrowDown: (i + 1) % count,
      }[event.key];
      if (!Number.isInteger(next)) return;
      event.preventDefault();
      activate(next, true);
    });
  });
}
