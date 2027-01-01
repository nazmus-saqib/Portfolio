import './project-view.css';
import './case-study-sections.css';
import { renderProjectDetail } from './project-view.js';
import { bindStudyInteractions } from './case-study-sections.js';
import { studies } from './study-catalog.js';
const assetUrl = path => import.meta.env.BASE_URL + path.replace(/^\/+/, '');

function bindPhotoViewer(panel) {
  const photos = [...panel.querySelectorAll('[data-work-photo]')];
  if (!photos.length) return;
  const dialog = document.createElement('dialog');
  dialog.id = 'case-photo-dialog';
  dialog.className = 'case-photo-dialog';
  dialog.setAttribute('aria-labelledby', 'case-photo-title');
  dialog.innerHTML = `
    <header class="case-photo-header">
      <h2 id="case-photo-title" aria-live="polite" aria-atomic="true"></h2>
      <button type="button" id="case-photo-close" aria-label="Close photo" autofocus>×</button>
    </header>
    <div class="case-photo-stage"><img alt=""></div>
    <nav class="case-photo-nav" aria-label="Photo navigation">
      <button type="button" data-photo-step="-1">
        <span aria-hidden="true">←</span>
        <span><span class="case-photo-direction">Previous photo</span><span class="case-photo-nav-title"></span></span>
      </button>
      <button type="button" data-photo-step="1">
        <span><span class="case-photo-direction">Next photo</span><span class="case-photo-nav-title"></span></span>
        <span aria-hidden="true">→</span>
      </button>
    </nav>`;
  panel.append(dialog);
  const title = dialog.querySelector('h2');
  const image = dialog.querySelector('img');
  const controls = dialog.querySelectorAll('[data-photo-step]');
  let index;

  function show(position) {
    const trigger = photos[position];
    if (!trigger) return;
    index = position;
    title.textContent = trigger.dataset.photoTitle;
    image.alt = trigger.querySelector('img').alt;
    image.src = trigger.dataset.workPhoto;
    for (const button of controls) {
      const adjacent = photos[index + Number(button.dataset.photoStep)];
      button.setAttribute('aria-disabled', String(!adjacent));
      button.querySelector('.case-photo-nav-title').textContent = adjacent?.dataset.photoTitle || '';
    }
  }

  photos.forEach((trigger, position) => {
    trigger.addEventListener('click', () => {
      show(position);
      trigger.focus({ preventScroll: true });
      dialog.showModal();
    });
  });
  controls.forEach(button => {
    button.addEventListener('click', () => show(index + Number(button.dataset.photoStep)));
  });
  dialog.querySelector('#case-photo-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    show(index + step);
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right ||
        event.clientY < top || event.clientY > bottom) dialog.close();
  });
}

export function renderOriginalStudy(panel, id) {
  const project = studies.find(item => item.id === id);
  if (!project) throw new Error(`Unknown case study: ${id}`);
  const template = document.createElement('template');
  template.innerHTML = renderProjectDetail(project, { assetUrl });
  const fragment = template.content;
  // The page router handles navigation and focus. Keep the original layout,
  // headings, body, links, photographs and footer from renderProjectDetail.
  fragment.querySelector('#dialog-title').setAttribute('aria-level', '1');
  for (const link of fragment.querySelectorAll('a[data-case-nav]')) link.removeAttribute('data-case-nav');
  for (const button of fragment.querySelectorAll('[data-project], [data-case-top], [data-contact]')) {
    const link = document.createElement('a');
    link.href = button.hasAttribute('data-contact') ? './#contact'
      : button.hasAttribute('data-case-top') ? '#case-top' : '?project=' + encodeURIComponent(button.dataset.project);
    for (const name of ['class','title','aria-label']) {
      if (button.hasAttribute(name)) link.setAttribute(name, button.getAttribute(name));
    }
    link.append(...button.childNodes);
    button.replaceWith(link);
  }
  panel.replaceChildren(fragment);
  bindStudyInteractions(panel);
  bindPhotoViewer(panel);
}
