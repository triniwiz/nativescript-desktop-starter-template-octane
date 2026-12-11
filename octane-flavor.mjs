import { mergeConfig } from 'vite';
import { baseConfig, getTypeCheckPlugins, registerFrameworkFlavor } from '@nativescript/vite/framework';
import { octane } from '@octanejs/vite-plugin';
import { nativeScriptRenderers } from '@nativescript-community/octane/config';

// Must run before baseConfig({ flavor: 'octane' }).
registerFrameworkFlavor({ flavor: 'octane' });

/**
 * The Octane flavor for @nativescript/vite. Octane's compiler emits
 * self-accepting `import.meta.hot` code for every component while serving, so
 * HMR needs nothing beyond Vite's standard protocol.
 *
 * @param {{ mode: string }} env
 * @param {{ octane?: import('@octanejs/vite-plugin').OctanePluginOptions, typeCheck?: import('@nativescript/vite/framework').TypeCheckSetting }} [options]
 * @returns {import('vite').UserConfig}
 */
export function octaneConfig({ mode }, options = {}) {
  return mergeConfig(baseConfig({ mode, flavor: 'octane' }), {
    plugins: [
      ...getTypeCheckPlugins('typescript', options.typeCheck),
      ...octane({ renderers: nativeScriptRenderers(), ...options.octane }),
    ],
  });
}
