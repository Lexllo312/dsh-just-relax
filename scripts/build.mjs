/**
 * input: src/client/index.ts, package.json (name)
 * output: client.js (DSH __ModuleLoader__.load browser bundle)
 * pos: build script bundling modular TypeScript client sources for DeepSeek Harness
 * (Sync this header and README.md when build inputs/outputs change.)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const entry = path.join(root, 'src', 'client', 'index.ts');
const outFile = path.join(root, 'client.js');

const result = await esbuild.build({
  entryPoints: [entry],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: ['es2022'],
  external: ['react', 'react/jsx-runtime'],
  charset: 'utf8',
  legalComments: 'none',
});

const bundled = result.outputFiles[0].text.trimEnd();
const indented = bundled
  .split('\n')
  .map((line) => (line.length ? '    ' + line : ''))
  .join('\n');

const wrapped = [
  '/* Generated from src/client/index.ts by scripts/build.mjs — do not edit directly. */',
  'window.__ModuleLoader__.load({',
  `  id: ${JSON.stringify(pkg.name)},`,
  '  factory(require) {',
  '    const module = { exports: {} };',
  '    const exports = module.exports;',
  indented,
  '    const out = module.exports;',
  '    return out && out.__esModule && out.default ? out.default : out;',
  '  },',
  '});',
  '',
].join('\n');

fs.writeFileSync(outFile, wrapped, 'utf8');
console.log(`Built ${path.relative(root, outFile)} (${Buffer.byteLength(wrapped)} bytes)`);
