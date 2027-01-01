export function initDigital(root, id) {
  const container = root.querySelector('.ux-case');
  if (!container) return;
  const target = document.getElementById(location.hash.slice(1));
  if (target && container.contains(target)) {
    for (let node = target; node !== container; node = node.parentElement) {
      if (node.matches('details')) node.open = true;
      if (node.matches('.ux-answer')) {
        const choices = node.closest('[data-ux-compare]');
        choices.querySelectorAll('[aria-controls]').forEach(btn =>
          btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-controls') === node.id)));
      }
    }
  }
  function select(button) {
    const group = button.closest('[data-ux-compare]');
    for (const option of group.querySelectorAll('button[aria-controls]')) {
      option.setAttribute('aria-pressed', String(button === option));
      document.getElementById(option.getAttribute('aria-controls')).hidden = option !== button;
    }
  }
  container.querySelectorAll('.ux-choices [aria-pressed="true"]').forEach(select);
  if (container.dataset.bound === id) return;
  container.dataset.bound = id;
  const dialog = container.querySelector('.ux-viewer');
  let images;
  let current;
  function show(index) {
    current = (index + images.length) % images.length;
    const trigger = images[current];
    const source = trigger.querySelector('img');
    dialog.querySelector('img').src = source.src;
    dialog.querySelector('img').alt = source.alt;
    dialog.querySelector('h2').textContent = trigger.dataset.uxTitle;
    dialog.querySelector('p').textContent = trigger.nextElementSibling.textContent;
    dialog.querySelector('span').textContent = (current + 1) + ' of ' + images.length;
    dialog.querySelectorAll('[data-ux-step]').forEach(button => { button.hidden = images.length === 1; });
  }
  container.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button?.matches('.ux-choices button')) select(button);
    if (button?.matches('[data-ux-open]')) {
      images = [...button.closest('.ux-gallery').querySelectorAll('[data-ux-open]')];
      show(Number(button.dataset.uxOpen));
      button.focus({ preventScroll: true });
      dialog.showModal();
    }
    if (button?.matches('[data-ux-step]')) show(current + Number(button.dataset.uxStep));
    if (button?.matches('[data-ux-close]') || event.target === dialog) dialog.close();
  });
  dialog?.addEventListener('keydown', event => {
    if (event.key === 'Escape') event.stopPropagation();
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
}
