const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

export function renderProjectTools(project) {
  if (!project.tools?.length) return '';
  const heading = `case-tools-${esc(project.id)}`;
  return `<section class="case-project-tools" aria-labelledby="${heading}"><h3 id="${heading}">Tools &amp; Methods</h3><ul class="case-tools" aria-label="Project Tools and Methods">${project.tools.map(tool=>`<li>${esc(tool)}</li>`).join('')}</ul></section>`;
}
