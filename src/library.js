import { projectIndex as categories } from './study-index.js';

export const projects = Object.entries(categories).flatMap(([category, [label, cases]]) =>
  cases.map(item => ({ ...item, category, label })));
export const byId = new Map(projects.map(item => [item.id, item]));
export const featured = [
  'suzy-store-setup-lime-ridge-mall',
  'retail-health-checks',
  'human-appeal-ris25-promotion',
].map(id => byId.get(id));
export const filters = [
  ['featured', 'Featured', featured],
  ...Object.entries(categories).map(([key, [label]]) =>
    [key, label, projects.filter(item => item.category === key)]),
  ['all', 'All', projects],
];
// A shared study has no selected tab. Use the full catalogue in that case.
export function nextCaseStudy(id, filter) {
  const selected = filters.find(([key]) => key === filter)?.[2];
  const list = selected?.some(item => item.id === id) ? selected : projects;
  // The Identify overview is linked from the role, outside the card catalogue.
  if (id === 'identify') return projects.find(item => item.category === 'delivery');
  const index = list.findIndex(item => item.id === id);
  return list[(index + 1) % list.length];
}

export const aliases = new Map([
  ['retail-storage-installation', 'suzy-store-setup-lime-ridge-mall'],
  ['suzy-store-setup', 'suzy-store-setup-lime-ridge-mall'],
  ['conference', 'human-appeal-ris25-promotion'],
]);

export const projectURL = id => `?project=${id}`;
export const filterURL = id => `?filter=${id}#projects`;
export const labelFor = item => item.title;
export const supplier = 'supplier-coordination';
export const network = 'industrial-network-support';
