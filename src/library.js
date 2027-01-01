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
