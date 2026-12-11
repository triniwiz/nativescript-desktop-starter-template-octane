import { defineConfig, mergeConfig } from 'vite';
import { octaneConfig } from './octane-flavor.mjs';
import { protect, restore } from './postcss-masonkit.mjs';

export default defineConfig(({ mode }) =>
  mergeConfig(octaneConfig({ mode }), {
    optimizeDeps: {
      // MasonKit must load as a single instance in dev. A pre-bundled subpath
      // (e.g. `/elements`) would carry its own copy of MasonKit's modules.
      exclude: [
        '@triniwiz/nativescript-masonkit',
        '@triniwiz/nativescript-masonkit/web',
        '@triniwiz/nativescript-masonkit/elements',
      ],
    },
    css: {
      postcss: {
        // Lets Tailwind layout utilities (flex, grid, gap, max-w, ...) reach
        // MasonKit views instead of being stripped for core layouts.
        plugins: [protect(), restore()],
      },
    },
  }),
);
