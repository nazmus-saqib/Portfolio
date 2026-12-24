import { diagonalArrow, renderCaseBrief, renderCaseFooter, renderProjectHeader } from './project-case-layout.js';

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

function renderActions(actions) {
  return `<ol class="coordination-actions" role="list">${actions.map(({ title, body }) => `
    <li><div><h4>${esc(title)}</h4><p>${esc(body)}</p></div></li>`).join('')}</ol>`;
}

function renderExamples(examples) {
  if (!examples?.length) return '';
  return `<div class="coordination-examples"><h4>Examples from recurring work</h4>
    ${examples.map(({ title, body }) => `<article><h5>${esc(title)}</h5><p>${esc(body)}</p></article>`).join('')}
  </div>`;
}

function renderOwnership(owners) {
  if (!owners?.length) return '';
  return `<div class="coordination-ownership"><h4>Who did what</h4><dl>
    ${owners.map(({ role, body }) => `<div><dt>${esc(role)}</dt><dd>${esc(body)}</dd></div>`).join('')}
  </dl></div>`;
}

function renderTemplates(artifacts, id) {
  return `<section class="coordination-section" id="${id}">
    <h3>Working templates</h3>
    <p>These examples illustrate the method using fictional placeholders.</p>
    <div class="coordination-templates">${artifacts.map(artifact => `
      <article class="coordination-template" data-coordination-template="${esc(artifact.id)}">
        <h4>${esc(artifact.title)}</h4>
        <div class="coordination-template-body">
          <p>${esc(artifact.description)}</p>
          <div class="coordination-table-scroll" tabindex="0" role="region" aria-label="${esc(artifact.title)}">
            <table><caption>${esc(artifact.title)}</caption>
              <thead><tr>${artifact.columns.map(column => `<th scope="col">${esc(column)}</th>`).join('')}</tr></thead>
              <tbody>${artifact.rows.map(row => `<tr>${row.map((cell, index) => index === 0
                ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
        </div>
      </article>`).join('')}
    </div>
  </section>`;
}

function renderControls(controls, id) {
  return `<section class="coordination-section" id="${id}" data-working-controls>
    <h3>Working controls</h3><p>${esc(controls.note)}</p>
    <ul>${controls.items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
  </section>`;
}

// Retain existing deep links for the coordinator projects and field photo logs.
export function renderDeliveryCase(project, { coverHtml, fieldNotes = '' }) {
  const coordination = project.coordinationCaseStudy;
  const field = project.storyType === 'field-service';
  const data = coordination || project.richCaseStudy || project;
  const id = suffix => `${coordination ? 'coordination' : 'case'}-${project.id}-${suffix}`;
  const actionId = id(field ? 'coordination' : coordination ? 'actions' : 'process');
  const outcomeId = id(field ? 'deliverables' : coordination ? 'result' : 'outcome');
  const sections = [
    { target: id('brief'), label: 'The brief' },
    { target: id('constraints'), label: 'Challenges' },
    { target: actionId, label: 'Coordination & risk' },
    { target: outcomeId, label: 'Outcomes' },
  ];
  let supportingContent;
  if (field) {
    sections.push({ target: id('process'), label: 'Field notes & photos' });
    supportingContent = fieldNotes;
  } else if (coordination) {
    sections.push({ target: id('templates'), label: 'Working templates' });
    supportingContent = renderTemplates(data.artifacts, id('templates'));
  } else {
    sections.push({ target: id('controls'), label: 'Working controls' });
    supportingContent = renderControls(project.workingControls, id('controls'));
  }
  const facts = data.facts || [
    { label: 'Role', value: project.role },
    { label: 'Period', value: project.year },
    { label: 'Typical project value', value: '$2,000–$12,000' },
    { label: 'Supplier network', value: '20+ vendors' },
  ];
  const context = field ? 'Field service' : data.kind || project.collaboration;
  const actions = field ? data.workflowCover.steps.map(step => ({ title: step.action, body: step.detail })) : data.actions;
  const caseClass = field ? 'case-study-detail case-study-detail--field-service' : 'coordination-case';
  return `<article class="case-detail delivery-case ${caseClass}" ${coordination ? `data-coordination-case="${esc(project.id)}"` : ''}>
    ${coverHtml}<div class="case-body">
      ${renderProjectHeader(project, { context, facts, sections })}
      ${renderCaseBrief(id('brief'), { className: 'coordination-section', body: field ? data.context.body : data.brief })}
      <section class="coordination-section delivery-constraints" id="${id('constraints')}">
        <h3>The challenge &amp; constraints</h3>
        <p>${esc(field ? data.challenge : project.challenge)}</p>
      </section>
      <section class="coordination-section" id="${actionId}">
        <h3>Coordination &amp; risk mitigation</h3>
        ${renderActions(actions)}
        ${renderExamples(data.examples)}
        ${renderOwnership(data.ownership)}
      </section>
      <section class="coordination-section coordination-result" id="${outcomeId}">
        <h3>Outcome &amp; deliverables</h3>
        <strong class="delivery-result-title">${esc(data.resultTitle || project.outcomeTitle)}</strong>
        <p>${esc(data.result || project.outcome)}</p>
        ${data.resultNote ? `<div class="coordination-evidence-note"><h4>Open items</h4><p>${esc(data.resultNote)}</p></div>` : ''}
      </section>
      ${supportingContent}
      ${project.id === 'change-coordination' ? `<button type="button" class="button button-secondary" data-project="human-appeal-ris25-promotion">See the promotional materials project ${diagonalArrow}</button>` : ''}
      ${renderCaseFooter()}
    </div>
  </article>`;
}
