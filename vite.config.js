import { defineConfig } from 'vite';
import { syncStaticWorkflow } from './scripts/static-workflow.mjs';

export default defineConfig({
  plugins: [{
    name: 'static-home-workflow',
    transformIndexHtml: {
      order: 'pre',
      handler: syncStaticWorkflow,
    },
  }],
});
