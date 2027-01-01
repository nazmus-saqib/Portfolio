import { categories, studies } from './study-catalog.js';

function card({id, title, summary, role}) {
  return {id, title, summary, role};
}
export const projectIndex = Object.fromEntries(Object.entries(categories).map(([key,[label,items]]) =>
  [key, [label, items.map(card)]]));
export const identifyOverview = card(studies.find(item => item.id === 'identify'));
