import { renderCaseBrief, renderProjectHeader } from './project-case-layout.js';

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5"/></svg>';
const items = values => `<ul>${values.map(value => `<li>${esc(value)}</li>`).join('')}</ul>`;

const sectionLabels = {
  brief: 'The brief',
  actions: 'Actions and decisions',
  result: 'Result and reflection',
  templates: 'Working templates',
};

export function renderCoordinationCase(project, { coverHtml = '' } = {}) {
  const data = project.coordinationCaseStudy;
  const id = suffix => `coordination-${project.id}-${suffix}`;
  const sections = Object.entries(sectionLabels).map(([key, label]) => ({ target: id(key), label }));
  const actionHeading = data.actionsTitle || (data.kind === 'Recurring workflow' ? 'How I handled the work' : 'How I moved the work forward');
  const resultHeading = data.resultTitle || (data.kind === 'Project example' ? 'What happened' : 'What this approach supported');
  const responsibilities = data.responsibilities?.length
    ? `<div><h4>My responsibilities</h4>${items(data.responsibilities)}</div>`
    : '';
  return `<article class="case-detail coordination-case" data-coordination-case="${esc(project.id)}">
    ${coverHtml}<div class="case-body">
      ${renderProjectHeader(project, { context: data.kind, facts: data.facts, sections })}
      ${renderCaseBrief(id('brief'), {
        className: 'coordination-section',
        description: data.briefTitle,
        body: data.brief,
        supportingContent: `<div class="coordination-pair">${responsibilities}<div><h4>Constraints</h4>${items(data.constraints)}</div></div>`,
      })}
      <section class="coordination-section" id="${id('actions')}"><h3>${esc(actionHeading)}</h3><ol class="coordination-actions">${data.actions.map((action,index) => `<li><span aria-hidden="true">${String(index+1).padStart(2,'0')}</span><div><h4>${esc(action.title)}</h4><p>${esc(action.body)}</p></div></li>`).join('')}</ol>${data.examples?.length ? `<section class="coordination-examples" aria-labelledby="${id('examples-title')}"><h4 id="${id('examples-title')}">Examples from recurring work</h4>${data.examples.map(example => `<article><h5>${esc(example.title)}</h5><p>${esc(example.body)}</p></article>`).join('')}</section>` : ''}<section class="coordination-ownership" aria-labelledby="${id('ownership-title')}"><h4 id="${id('ownership-title')}">Who did what</h4><dl>${data.ownership.map(owner => `<div><dt>${esc(owner.role)}</dt><dd>${esc(owner.body)}</dd></div>`).join('')}</dl></section></section>
      <section class="coordination-section coordination-result" id="${id('result')}"><h3>${esc(resultHeading)}</h3><p>${esc(data.result)}</p>${data.resultNote ? `<div class="coordination-evidence-note" role="note" aria-labelledby="${id('evidence-title')}"><h4 id="${id('evidence-title')}">Evidence boundary</h4><p>${esc(data.resultNote)}</p></div>` : ''}<h4>What I learned</h4>${items(data.lessons)}</section>
      <section class="coordination-section" id="${id('templates')}"><h3>Working templates</h3><p>These illustrations contain fictional placeholders and do not reproduce employer records.</p><div class="coordination-templates">${data.artifacts.map(artifact => `<article class="coordination-template" data-coordination-template="${esc(artifact.id)}"><h4>${esc(artifact.title)}</h4><div class="coordination-template-body"><p>${esc(artifact.description)}</p><div class="coordination-table-scroll" tabindex="0" role="region" aria-label="${esc(artifact.title)}"><table><caption>${esc(artifact.title)}</caption><thead><tr>${artifact.columns.map(column => `<th scope="col">${esc(column)}</th>`).join('')}</tr></thead><tbody>${artifact.rows.map(row => `<tr>${row.map((cell,cellIndex) => cellIndex===0?`<th scope="row">${esc(cell)}</th>`:`<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div></article>`).join('')}</div></section>
      ${project.id==='change-coordination'?`<button type="button" class="button button-secondary" data-project="human-appeal-ris25-promotion">See the promotional materials project ${arrow}</button>`:''}
      <button class="case-contact" type="button" data-contact>Let’s talk about the work ${arrow}</button>
    </div>
  </article>`;
}
