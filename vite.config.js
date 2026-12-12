import { cpSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/milestoner-v2-preview/',
  // Temporary standalone demo. Keep it out of the shared lab and playground assets.
  plugins: [{
    name: 'solaris-demo',
    apply: 'build',
    writeBundle({ dir }) {
      cpSync('solaris', join(dir, 'solaris'), { recursive: true });
    },
  }],
  define: {'import.meta.env.VITE_CURRENT_HOME': JSON.stringify('true'), 'import.meta.env.VITE_PROJECT_CARD_LAB': JSON.stringify('false')},
  build: {rollupOptions: {input: {app: 'index.html', onboarding: 'review/onboarding/index.html', account: 'review/account/index.html'}}},
});
