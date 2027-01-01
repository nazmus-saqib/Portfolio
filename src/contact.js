async function copyAddress(email, address, status) {
  try {
    await navigator.clipboard.writeText(email);
    status.textContent = 'Email copied';
  } catch {
    // Keep the address selected for manual copying if clipboard access is blocked.
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* Manual copy remains available. */ }
    status.textContent = copied ? 'Email copied' : 'Address selected. Use your device’s Copy command.';
  }
}

export function bindContact(email) {
  const panel = document.getElementById('contact');
  const dialog = panel.querySelector('#email-dialog');
  for (const button of panel.querySelectorAll('.copy-email')) {
    const inDialog = dialog.contains(button);
    const address = panel.querySelector(inDialog ? '#email-address' : '.contact-email');
    const status = panel.querySelector(inDialog ? '#email-status' : '#copy-status');
    let timer;
    button.addEventListener('click', async () => {
      await copyAddress(email, address, status);
      clearTimeout(timer);
      timer = setTimeout(() => { status.textContent = ''; }, 5000);
    });
  }

  // Leave both mailto links usable when native modal dialogs aren't available.
  if (!dialog.showModal) return;
  for (const link of panel.querySelectorAll('[data-email-compose]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', dialog.id);
    link.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      link.focus({ preventScroll: true });
      dialog.querySelector('#email-status').textContent = '';
      dialog.showModal();
    });
  }
  dialog.querySelector('#email-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right ||
        event.clientY < top || event.clientY > bottom) dialog.close();
  });
}
