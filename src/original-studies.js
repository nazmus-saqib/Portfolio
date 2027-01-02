import './original-studies.css';
import { nextCaseStudy, projectURL } from './library.js';

// All cards open the complete study immediately. A visitor can navigate away
// while its shared renderer is still downloading.
export async function initOriginalStudy(panel, id, filter) {
  try {
    const { renderOriginalStudy } = await import('./original-study-content.js');
    if (!panel.isConnected) return;
    renderOriginalStudy(panel, id);
    const next = nextCaseStudy(id, filter);
    const link = panel.querySelector('.case-next');
    link.href = projectURL(next.id);
    link.title = next.title;
    link.setAttribute('aria-label', 'Next Case Study — ' + next.title);

    // Keep all three footer actions below the interactive supplier exercise.
    const simulator = panel.parentElement.querySelector('#supplier-decision');
    if (simulator) link.closest('.case-footer').before(simulator);
    panel.dataset.loaded = 'true';
  } catch (error) {
    console.error('Unable to load case study', id, error);
    panel.textContent = 'The case study couldn’t load. Refresh the page to try again.';
  } finally {
    panel.removeAttribute('aria-busy');
  }
}
