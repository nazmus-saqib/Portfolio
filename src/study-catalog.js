import { coordinationProjects } from './projects/coordination/index.js';
import { dynamicInfotechProjects } from './projects/dynamic-infotech/index.js';
import { biwtaProject } from './projects/biwta/webpages/project.js';
import { convayProject } from './projects/convay/webpages/project.js';
import { ereturnProject } from './projects/ereturn/webpages/project.js';
import { mideastFashionProject } from './projects/mideast-fashion/webpages/project.js';
import { odinProject } from './projects/odin/webpages/project.js';
import { qareProject } from './projects/qare/webpages/project.js';
import { quantiblyProject } from './projects/quantibly/webpages/project.js';
import { signfyProject } from './projects/signfy/webpages/project.js';

import { identifyProject } from './projects/identify/webpages/project.js';

// Each category also sets the order of its cards in All.
const fieldById = new Map(dynamicInfotechProjects.map(project => [project.id, project]));
export const categories = {
  it: ['IT Field Work', ['suzy-store-setup-lime-ridge-mall', 'retail-health-checks', 'industrial-network-support'].map(id => fieldById.get(id))],
  delivery: ['Operations', coordinationProjects],
  digital: ['System Design', [
    convayProject, ereturnProject, biwtaProject, signfyProject, qareProject,
    odinProject, mideastFashionProject, quantiblyProject,
  ]],
};
export const studies = [identifyProject, ...Object.values(categories).flatMap(([,items]) => items)];
