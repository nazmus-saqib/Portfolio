import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { professionalSummary, workflow } from '../src/content.js';
import { renderWorkflowReading } from '../src/workflow-infographic.js';

const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

function replaceGeneratedBlock(html, name, markup) {
  const start = `<!-- ${name}:start -->`;
  const end = `<!-- ${name}:end -->`;
  const startIndex = html.indexOf(start);
  const endIndex = html.indexOf(end, startIndex + start.length);
  if (startIndex === -1 || endIndex === -1) throw new Error(`Missing static workflow markers: ${name}`);
  return html.slice(0, startIndex + start.length) + '\n' + markup + '\n          ' + html.slice(endIndex);
}

// Keep the checked-in no-JavaScript HTML and every Vite-served copy aligned
// with the same workflow data and plain list used by the Profile view.
export function syncStaticWorkflow(html) {
  const overview = `          <p class="professional-availability">${escapeHtml(professionalSummary.availability)}</p>
          <p class="static-summary">${escapeHtml(workflow.intro)}</p>
          <section id="static-workflow" aria-labelledby="static-workflow-title">
            <h2 id="static-workflow-title">${escapeHtml(workflow.heading)}</h2>
            ${renderWorkflowReading()}
            <p class="workflow-footnote">${escapeHtml(workflow.footnote)}</p>
          </section>
          <ul class="static-evidence" aria-label="Professional highlights">${workflow.stats.map(stat => `
            <li><strong>${escapeHtml(stat.value)}</strong> ${escapeHtml(stat.label)} · ${escapeHtml(stat.detail)}</li>`).join('')}
          </ul>`;
  const learning = `          <p>${escapeHtml(professionalSummary.background)}</p>
          <p><strong>Currently building</strong> · ${workflow.currentlyBuilding.map(escapeHtml).join(', ')}</p>`;
  return replaceGeneratedBlock(replaceGeneratedBlock(html, 'static-workflow', overview), 'static-workflow-learning', learning);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const indexPath = fileURLToPath(new URL('../index.html', import.meta.url));
  const source = readFileSync(indexPath, 'utf8');
  const updated = syncStaticWorkflow(source);
  if (process.argv.includes('--check')) {
    if (source !== updated) throw new Error('Static workflow HTML is out of date. Run node scripts/static-workflow.mjs.');
  } else {
    writeFileSync(indexPath, updated);
  }
}
