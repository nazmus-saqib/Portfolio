import { digitalCases } from '../src/digital-library.js';

// Only include the approved presentation in a production build. Importing the
// archive directly in browser bundles would also expose unused working notes,
// filenames and paths to withheld images. Development keeps the normal modules.
export function staticDigital() {
  return {
    name: 'public-digital-studies',
    apply: 'build',
    enforce: 'pre',
    transform(_source, id) {
      if (!id.endsWith('/src/digital-library.js')) return;
      return {
        code: `export const digitalCases = ${JSON.stringify(digitalCases)};
          export { initDigital } from './digital-controls.js';`,
        map: null,
      };
    },
  };
}
