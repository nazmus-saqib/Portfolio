import './original-studies.css';

// All cards open the complete study immediately. A visitor can navigate away
// while its shared renderer is still downloading.
export async function initOriginalStudy(panel, id) {
  try {
    const { renderOriginalStudy } = await import('./original-study-content.js');
    if (!panel.isConnected) return;
    renderOriginalStudy(panel, id);
    panel.dataset.loaded = 'true';
  } catch (error) {
    console.error('Unable to load case study', id, error);
    panel.textContent = 'The case study couldn’t load. Refresh the page to try again.';
  } finally {
    panel.removeAttribute('aria-busy');
  }
}
