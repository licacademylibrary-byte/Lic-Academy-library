// Bundles the Science Lab's 3D scenes (Three.js) into public/vendor/, loaded on demand by the experiments.
// Run: node tools/build-lab-3d.mjs
import { build } from 'esbuild';

await build({
  entryPoints: { solar3d: 'src/science/three/solar3d.ts' },
  outdir: 'public/vendor',
  bundle: true,
  format: 'esm',
  minify: true,
  target: 'es2020',
  legalComments: 'none',
  banner: { js: '/* LIC Library science lab · includes Three.js (MIT licence, see three-LICENSE.txt) */' },
});
console.log('built public/vendor/solar3d.js');
