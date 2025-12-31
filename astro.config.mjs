import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: true,  // tailwind preconfigurado
    }),
  ],

  adapter: netlify({
    devFeatures: {
      environmentVariables: true,
    },
  }),
});
