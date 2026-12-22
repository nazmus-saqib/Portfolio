import { workflow } from './content.js';

const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&#34;', "'": '&#39;',
}[character]));
const { stages, fields, labels, ui } = workflow;
const lastIndex = stages.length - 1;

function activeStage(index, rush) {
  const stage = stages[index];
  return rush && stage.rush ? { ...stage, ...stage.rush } : stage;
}

function renderFields(index) {
  return fields.map(field => {
    const filled = index >= field.filledAt;
    return `<li class="workflow-field" data-workflow-field="${field.id}" data-filled="${filled}">${escapeHtml(field.name)}<span aria-hidden="true">${filled ? '✓' : '○'}</span><span class="sr-only"> ${escapeHtml(filled ? ui.filled : ui.missing)}</span></li>`;
  }).join('');
}

function filledCount(index) {
  return `${fields.filter(field => index >= field.filledAt).length} ${ui.of} ${fields.length} ${ui.filled}`;
}

function renderLabels(index, rush) {
  return labels
    .filter(label => index >= label.from && (label.until === undefined || index <= label.until) && (!label.rushOnly || rush))
    .map(label => `<li class="workflow-label" data-workflow-label="${label.id}">${escapeHtml(label.name)}</li>`)
    .join('');
}

function renderDetail(index, rush) {
  const stage = activeStage(index, rush);
  return `<section id="workflow-detail" class="workflow-detail" data-workflow-detail aria-live="off" aria-atomic="true">
    <div class="workflow-detail-heading">
      <h3 data-workflow-title>${escapeHtml(stage.name)}</h3>
      <p class="workflow-stage-count" data-workflow-count>${ui.stage} ${index + 1} ${ui.of} ${stages.length}</p>
    </div>
    <div class="workflow-detail-summary">
      <div class="workflow-risk-guard"><strong>${escapeHtml(ui.guard)}</strong><p data-workflow-guard-summary>${escapeHtml(stage.riskSummary)}</p></div>
      <div class="workflow-what"><strong>${escapeHtml(ui.what)}</strong><p data-workflow-what-summary>${escapeHtml(stage.summary)}</p></div>
    </div>
    <div class="workflow-detail-actions">
      <p class="workflow-who"><strong>${escapeHtml(ui.who)}</strong> <span data-workflow-who>${escapeHtml(stage.who)}</span></p>
      <button type="button" class="workflow-read-more" data-workflow-details-toggle aria-expanded="false" aria-controls="workflow-detail-expanded">${escapeHtml(ui.readMore)}</button>
    </div>
    <div id="workflow-detail-expanded" class="workflow-detail-expanded" hidden>
      <p><strong>${escapeHtml(ui.what)}</strong><span data-workflow-what>${escapeHtml(stage.what)}</span></p>
      <p><strong>${escapeHtml(ui.guard)}</strong><span data-workflow-guard>${escapeHtml(stage.guard)}</span></p>
    </div>
  </section>`;
}

export function renderWorkflowReading() {
  return `<ol class="workflow-reading-list" data-workflow-reading>${stages.map(stage => `<li>
    <h3>${escapeHtml(stage.name)}</h3>
    <p><strong>${escapeHtml(ui.what)}</strong> <span>${escapeHtml(stage.what)}</span></p>
    <p><strong>${escapeHtml(ui.guard)}</strong> <span>${escapeHtml(stage.guard)}</span></p>
  </li>`).join('')}</ol>`;
}

export function renderHomeWorkflow({ reading = false } = {}) {
  if (reading) return `<section class="home-workflow home-workflow-reading" aria-labelledby="home-workflow-title">
    <h2 id="home-workflow-title">${escapeHtml(workflow.heading)}</h2>
    ${renderWorkflowReading()}
    <p class="workflow-footnote">${escapeHtml(workflow.footnote)}</p>
  </section>`;

  return `<section class="home-workflow" aria-labelledby="home-workflow-title" data-home-workflow>
    <h2 id="home-workflow-title">${escapeHtml(workflow.heading)}</h2>
    <div class="workflow-toolbar">
      <div class="workflow-mode" role="group" aria-label="${escapeHtml(ui.mode)}">
        <button type="button" data-workflow-mode="regular" aria-pressed="true">${escapeHtml(ui.regular)}</button>
        <button type="button" data-workflow-mode="rush" aria-pressed="false">${escapeHtml(ui.rush)}</button>
      </div>
      <div class="workflow-controls">
        <button type="button" data-workflow-action="previous" disabled>${escapeHtml(ui.previous)}</button>
        <button type="button" data-workflow-action="play" class="workflow-play">${escapeHtml(ui.play)}</button>
        <button type="button" data-workflow-action="next">${escapeHtml(ui.next)}</button>
      </div>
    </div>
    <progress class="workflow-progress" data-workflow-progress max="${stages.length}" value="1" aria-label="${escapeHtml(ui.progress)}"></progress>
    <div class="workflow-track" aria-hidden="true">
      <div class="workflow-job-card" data-workflow-job-card><span>${escapeHtml(ui.jobCard)}</span></div>
    </div>
    <ol class="workflow-stages" aria-label="${escapeHtml(ui.stages)}">
      ${stages.map((stage, index) => `<li class="workflow-stage-item" style="--stage-column:${index + 1}">
        <button type="button" class="workflow-stage-button" data-workflow-stage="${stage.id}" aria-controls="workflow-detail"${index === 0 ? ' aria-current="step"' : ''} data-completed="false">
          <span class="workflow-stage-number">${index + 1}</span><span class="workflow-stage-name">${escapeHtml(stage.short)}</span>
        </button>
        ${index === 0 ? renderDetail(0, false) : ''}
      </li>`).join('')}
    </ol>
    <div class="workflow-trello">
      <ul class="workflow-label-list" aria-label="${escapeHtml(ui.labels)}" data-workflow-labels>${renderLabels(0, false)}</ul>
      <details class="workflow-card-details" data-workflow-card-details>
        <summary><span>${escapeHtml(ui.cardDetails)}</span><span class="workflow-filled-count" data-workflow-filled-count>${escapeHtml(filledCount(0))}</span>${chevron}</summary>
        <div class="workflow-card-details-content">
          <ul class="workflow-field-list" aria-label="${escapeHtml(ui.cardFields)}" data-workflow-fields>${renderFields(0)}</ul>
          <p class="workflow-footnote">${escapeHtml(workflow.footnote)}</p>
        </div>
      </details>
    </div>
  </section>`;
}

const bindings = new WeakMap();

export function bindHomeWorkflow(container) {
  const section = container?.matches('[data-home-workflow]') ? container : container?.querySelector('[data-home-workflow]');
  if (!section) return () => {};
  bindings.get(section)?.();
  const tabs = [...section.querySelectorAll('[data-workflow-stage]')];
  const modeButtons = [...section.querySelectorAll('[data-workflow-mode]')];
  const detail = section.querySelector('[data-workflow-detail]');
  const detailsToggle = section.querySelector('[data-workflow-details-toggle]');
  const expandedDetail = section.querySelector('#workflow-detail-expanded');
  const play = section.querySelector('[data-workflow-action="play"]');
  const previous = section.querySelector('[data-workflow-action="previous"]');
  const next = section.querySelector('[data-workflow-action="next"]');
  const card = section.querySelector('[data-workflow-job-card]');
  const fieldList = section.querySelector('[data-workflow-fields]');
  const filledCountLabel = section.querySelector('[data-workflow-filled-count]');
  const labelList = section.querySelector('[data-workflow-labels]');
  const progress = section.querySelector('[data-workflow-progress]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let index = 0;
  let rush = false;
  let visible = false;
  let playing = false;
  let automatic = !reducedMotion.matches;
  let started = false;
  let interacted = false;
  let timer;

  function updatePlayButton() {
    play.textContent = playing ? ui.pause : index === lastIndex ? ui.replay : ui.play;
  }

  function clearTimer() {
    clearTimeout(timer);
    timer = undefined;
  }

  function schedule() {
    clearTimer();
    if (!playing || !visible || document.hidden || index === lastIndex) return;
    timer = setTimeout(() => {
      select(index + 1);
      if (index === lastIndex) {
        playing = false;
        updatePlayButton();
      } else {
        schedule();
      }
    }, 4500);
  }

  function setDetailExpanded(expanded) {
    expandedDetail.hidden = !expanded;
    detailsToggle.setAttribute('aria-expanded', String(expanded));
    detailsToggle.textContent = expanded ? ui.showLess : ui.readMore;
  }

  function select(nextIndex) {
    index = Math.min(lastIndex, Math.max(0, nextIndex));
    const stage = activeStage(index, rush);
    // Set live-region text and move the detail card into its active list item.
    detail.querySelector('[data-workflow-count]').textContent = `${ui.stage} ${index + 1} ${ui.of} ${stages.length}`;
    detail.querySelector('[data-workflow-title]').textContent = stage.name;
    detail.querySelector('[data-workflow-what-summary]').textContent = stage.summary;
    detail.querySelector('[data-workflow-guard-summary]').textContent = stage.riskSummary;
    detail.querySelector('[data-workflow-what]').textContent = stage.what;
    detail.querySelector('[data-workflow-guard]').textContent = stage.guard;
    detail.querySelector('[data-workflow-who]').textContent = stage.who;
    setDetailExpanded(false);
    if (detail.parentElement !== tabs[index].parentElement) tabs[index].parentElement.append(detail);
    tabs.forEach((tab, i) => {
      if (i === index) tab.setAttribute('aria-current', 'step');
      else tab.removeAttribute('aria-current');
      tab.dataset.completed = String(i < index);
    });
    card.style.setProperty('--workflow-index', index);
    fieldList.innerHTML = renderFields(index);
    filledCountLabel.textContent = filledCount(index);
    labelList.innerHTML = renderLabels(index, rush);
    progress.value = index + 1;
    previous.disabled = index === 0;
    next.disabled = index === lastIndex;
    updatePlayButton();
  }

  function manualInteraction() {
    clearTimer();
    automatic = false;
    interacted = true;
    playing = false;
    detail.setAttribute('aria-live', 'polite');
    updatePlayButton();
  }

  function handleViewport() {
    if (visible && !document.hidden && automatic && !started && !interacted) {
      started = true;
      playing = true;
      detail.setAttribute('aria-live', 'off');
      updatePlayButton();
    }
    schedule();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= 0.15;
    handleViewport();
  }, { threshold: [0, 0.15] });
  observer.observe(section);
  document.addEventListener('visibilitychange', handleViewport, options);
  reducedMotion.addEventListener('change', event => {
    if (event.matches) {
      automatic = false;
      if (!interacted) {
        playing = false;
        clearTimer();
        updatePlayButton();
      }
    }
  }, options);

  // Navigation, keyboard interaction and opening an overlay also stop a running
  // demonstration. Before the observer starts it, scrolling can reveal the card.
  function outsideInteraction(event) {
    if (playing && !section.contains(event.target)) manualInteraction();
  }
  document.addEventListener('pointerdown', outsideInteraction, options);
  document.addEventListener('keydown', outsideInteraction, options);

  section.addEventListener('pointerdown', event => {
    if (!event.target.closest('[data-workflow-action="play"]')) manualInteraction();
  }, options);
  section.addEventListener('focusin', event => {
    if (!event.target.closest('[data-workflow-action="play"]')) manualInteraction();
  }, options);
  section.addEventListener('keydown', event => {
    const tabIndex = tabs.indexOf(event.target);
    if (!event.target.closest('[data-workflow-action="play"]')) manualInteraction();
    if (tabIndex === -1) return;
    const directions = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let destination;
    if (event.key in directions) destination = Math.min(lastIndex, Math.max(0, tabIndex + directions[event.key]));
    else if (event.key === 'Home') destination = 0;
    else if (event.key === 'End') destination = lastIndex;
    else return;
    event.preventDefault();
    select(destination);
    tabs[destination].focus();
  }, options);
  section.addEventListener('click', event => {
    const stageButton = event.target.closest('[data-workflow-stage]');
    if (stageButton) {
      manualInteraction();
      select(tabs.indexOf(stageButton));
      return;
    }
    const modeButton = event.target.closest('[data-workflow-mode]');
    if (modeButton) {
      manualInteraction();
      rush = modeButton.dataset.workflowMode === 'rush';
      modeButtons.forEach(button => button.setAttribute('aria-pressed', String(button === modeButton)));
      select(index);
      return;
    }
    if (event.target.closest('[data-workflow-details-toggle]')) {
      manualInteraction();
      setDetailExpanded(expandedDetail.hidden);
      return;
    }
    const control = event.target.closest('[data-workflow-action]');
    if (!control) return;
    const action = control.dataset.workflowAction;
    if (action === 'play') {
      const wasPlaying = playing;
      manualInteraction();
      if (wasPlaying) return;
      if (index === lastIndex) select(0);
      playing = true;
      updatePlayButton();
      schedule();
    } else {
      manualInteraction();
      select(index + (action === 'next' ? 1 : -1));
    }
  }, options);

  const cleanup = () => {
    clearTimer();
    observer.disconnect();
    listeners.abort();
    bindings.delete(section);
  };
  bindings.set(section, cleanup);
  return cleanup;
}

const chevron = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function renderIssue(issue) {
  return `<details class="how-work-issue" data-work-issue="${issue.id}">
    <summary><span>${escapeHtml(issue.label)}</span>${chevron}</summary>
    <div class="how-work-issue-content"><p>${escapeHtml(issue.action)} ${escapeHtml(issue.decision)}</p></div>
  </details>`;
}

function renderTemplate(template) {
  return `<details class="how-work-tool" data-work-template="${template.id}">
    <summary><span>${escapeHtml(template.title)}</span>${chevron}</summary>
    <div class="how-work-tool-content"><p>${escapeHtml(template.description)}</p><div class="work-template-preview">${template.preview}</div></div>
  </details>`;
}

export function renderWorkflowDisclosures() {
  return `<div class="workflow-disclosures">
    <details class="workflow-disclosure" data-workflow-disclosure="issues">
      <summary><span>${escapeHtml(ui.issuesHeading)}</span>${chevron}</summary>
      <div class="how-work-issues">${workflow.issues.map(renderIssue).join('')}</div>
    </details>
    <details class="workflow-disclosure" data-workflow-disclosure="templates">
      <summary><span>${escapeHtml(ui.templatesHeading)}</span>${chevron}</summary>
      <div class="workflow-template-content"><p>${escapeHtml(ui.templateIntro)}</p><div class="how-work-tools-grid">${workflow.templates.map(renderTemplate).join('')}</div></div>
    </details>
  </div>`;
}
