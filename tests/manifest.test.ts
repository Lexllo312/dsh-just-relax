/**
 * input: package.json, index.js, cordis.patch.yml, locale/*.json, icon.svg, docs/DETAIL*.md, docs/preview.svg
 * output: compliance tests enforcing DeepSeek Harness dsh-v0.3.0-rc.2 manifest, i18n, and artwork rules
 * pos: package & specification regression suite under tests/
 * (Sync this header and tests/ARCHITECTURE.md when DSH target contracts change.)
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FORBIDDEN_SVG_TAGS = /<(script|style|image|foreignObject|text|animate|animateTransform|animateMotion|set)\b/i;

function readUtf8(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

describe('DeepSeek Harness dsh-v0.3.0-rc.2 package compliance', () => {
  it('declares valid package.json exports, files, scripts, engines, React 19 peer, zero runtime dependencies, and dsh metadata', () => {
    const pkg = JSON.parse(readUtf8('package.json')) as {
      name: string;
      type: string;
      engines?: { node?: string; dsh?: string };
      peerDependencies?: Record<string, string>;
      dependencies?: Record<string, string>;
      exports: Record<string, string>;
      files: string[];
      dsh: {
        manifestVersion?: number;
        client: { platform: string; immediately: boolean; inject: string[] };
        bundle: { patch: string };
      };
    };

    assert.equal(pkg.name, 'dsh-just-relax');
    assert.equal(pkg.type, 'module');
    assert.equal(pkg.engines?.node, '^24.22.3 || >=26.13.1');
    assert.equal(pkg.engines?.dsh, '^0.3.0-rc.2');
    assert.equal(pkg.peerDependencies?.react, '^19.3.1');
    assert.equal(pkg.dependencies, undefined, 'runtime plugin package must keep zero runtime dependencies');
    assert.equal(pkg.exports['.'], './index.js');
    assert.equal(pkg.exports['./client'], './client.js');
    assert.equal(pkg.exports['./icon'], './icon.svg');
    assert.equal(pkg.exports['./locale/*.json'], './locale/*.json');
    assert.equal(pkg.exports['./package.json'], './package.json');
    assert.ok(fs.existsSync(path.join(ROOT, 'index.js')));
    assert.ok(pkg.files.includes('client.js'));
    assert.ok(pkg.files.includes('docs'), 'files must ship docs/ for Plugin Manager detail preview');
    assert.ok(pkg.files.includes('icon.svg'));
    assert.equal(pkg.dsh.manifestVersion, 1);
    assert.equal(pkg.dsh.client.platform, 'web');
    assert.equal(typeof pkg.dsh.client.immediately, 'boolean');
    assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-conversation'));
    assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-locale'));
    assert.ok(fs.existsSync(path.join(ROOT, pkg.dsh.bundle.patch)));
    assert.match(readUtf8(pkg.dsh.bundle.patch), /name:\s*['"]dsh-just-relax['"]/);
  });

  it('ships valid locale/en.json, locale/zh.json, and matching single-image docs/DETAIL*.md files', () => {
    for (const lang of ['en', 'zh'] as const) {
      const raw = readUtf8(`locale/${lang}.json`);
      assert.equal(raw.includes('\uFEFF'), false, `${lang}.json must not contain BOM`);
      assert.equal(raw.includes('\u200B'), false, `${lang}.json must not contain ZWSP`);
      const parsed = JSON.parse(raw) as { meta?: { title?: string; description?: string; detail?: string } };
      assert.ok(typeof parsed.meta?.title === 'string' && parsed.meta.title.trim().length > 0);
      assert.ok(typeof parsed.meta?.description === 'string' && parsed.meta.description.trim().length > 0);
      assert.ok(typeof parsed.meta?.detail === 'string' && parsed.meta.detail.endsWith('.md'));

      const detailAbs = path.join(ROOT, parsed.meta.detail);
      assert.ok(fs.existsSync(detailAbs), `declared meta.detail must exist: ${parsed.meta.detail}`);
      const md = fs.readFileSync(detailAbs, 'utf8').trim();
      const match = /^!\[([^\]]+)\]\(([^)]+)\)$/.exec(md);
      assert.ok(match, `${parsed.meta.detail} must be a single markdown image line per plugin-details.md`);
      const imgAbs = path.resolve(path.dirname(detailAbs), match[2]!);
      assert.ok(fs.existsSync(imgAbs), `referenced detail image must exist beside document: ${match[2]}`);
    }
  });

  it('keeps icon.svg (36x36) and docs/preview.svg (640x300) compliant with artwork restrictions', () => {
    const iconSvg = readUtf8('icon.svg');
    assert.ok(Buffer.byteLength(iconSvg) <= 256 * 1024);
    assert.match(iconSvg, /width="36"/);
    assert.match(iconSvg, /height="36"/);
    assert.match(iconSvg, /viewBox="0 0 36 36"/);
    assert.equal(FORBIDDEN_SVG_TAGS.test(iconSvg), false, 'icon.svg must exclude forbidden SVG elements');
    assert.equal(/\bon[a-z]+=/i.test(iconSvg), false, 'icon.svg must contain no event handlers');

    const previewSvg = readUtf8('docs/preview.svg');
    assert.ok(Buffer.byteLength(previewSvg) <= 1024 * 1024);
    assert.match(previewSvg, /width="640"/);
    assert.match(previewSvg, /height="300"/);
    assert.match(previewSvg, /viewBox="0 0 640 300"/);
    assert.equal(FORBIDDEN_SVG_TAGS.test(previewSvg), false, 'preview.svg must exclude forbidden SVG elements');
    assert.equal(/\bon[a-z]+=/i.test(previewSvg), false, 'preview.svg must contain no event handlers');
  });

  it('keeps built client.js wrapped in window.__ModuleLoader__.load with no Node builtins', () => {
    const bundle = readUtf8('client.js');
    assert.match(bundle, /window\.__ModuleLoader__\.load\(\{\s*id:\s*["']dsh-just-relax["']/);
    assert.equal(/require\(["']node:/.test(bundle), false, 'browser client bundle must never import node:*');
  });

  it('declares valid relative screenshot paths in screenshots.json for dsh-market', () => {
    const list = JSON.parse(readUtf8('screenshots.json')) as unknown;
    assert.ok(Array.isArray(list) && list.length >= 1 && list.length <= 8);
    for (const rel of list) {
      assert.equal(typeof rel, 'string');
      assert.equal(rel.startsWith('/'), false, 'screenshot path must be relative');
      assert.equal(rel.includes('..'), false, 'screenshot path must stay inside repo');
      assert.ok(fs.existsSync(path.join(ROOT, rel)), `screenshot file must exist: ${rel}`);
    }
  });
});
