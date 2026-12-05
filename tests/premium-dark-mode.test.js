import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const study = read('src/lib/study.jsx');
const shell = read('src/components/Shell.jsx');
const html = read('index.html');
const dark = read('src/styles/premium-dark-mode.css');
const main = read('src/main.jsx');

function luminance(hex) {
  const values = hex.replace('#', '').match(/.{2}/g).map((value) => parseInt(value, 16) / 255);
  const channels = values.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}
function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test('appearance preference supports light, dark and system in the existing settings record', () => {
  assert.match(study, /\['dark', 'light', 'system'\]\.includes\(settings\.theme\)/);
  assert.match(study, /\['dark', 'light', 'system'\]\.includes\(restoredSettings\.theme\)/);
  assert.match(study, /themePreference === 'system' \? systemTheme/);
  assert.match(study, /data-theme-preference', themePreference/);
  assert.match(study, /localStorage\.setItem\(KEY, JSON\.stringify\(state\)\)/);
});

test('system default tracks operating-system color-scheme changes', () => {
  assert.match(study, /matchMedia\('\(prefers-color-scheme: dark\)'\)/);
  assert.match(study, /media\.addEventListener\?\.\('change', update\)/);
  assert.match(html, /preference === 'system' \? \(window\.matchMedia/);
});

test('first paint resolves saved appearance before application JavaScript mounts', () => {
  assert.match(html, /localStorage\.getItem\('vtu-examprep-v1'\)/);
  assert.match(html, /data-theme-preference', preference/);
  assert.ok(main.indexOf("import './styles/premium-dark-mode.css'") > main.indexOf("import './styles/google-ai-design-system.css'"));
});

test('appearance dropdown exposes all three color-scheme choices with selected semantics', () => {
  for (const value of ["value: 'light'", "value: 'dark'", "value: 'system'"]) assert.ok(shell.includes(value));
  assert.match(shell, /aria-pressed=\{\(settings\.theme \|\| "dark"\) === value\}/);
});

test('primary and secondary text meet WCAG AA on dark surfaces', () => {
  assert.ok(contrast('#F5F7FC', '#121722') >= 4.5);
  assert.ok(contrast('#D0D8E5', '#121722') >= 4.5);
  assert.ok(contrast('#A7B3C5', '#121722') >= 4.5);
  assert.ok(contrast('#A9C7FF', '#0B0D12') >= 4.5);
});

test('dark palette centralizes semantic states and avoids filter-based inversion', () => {
  for (const token of ['#0b0d12', '#121722', '#192231', '#202b3b', '#f5f7fc', '#d0d8e5', '#a7b3c5', '#8ab4ff', '#a9c7ff', '#354257', '#65d6a5', '#ffd27a', '#ff8585']) {
    assert.ok(dark.toLowerCase().includes(token), 'Missing token ' + token);
  }
  assert.doesNotMatch(dark, /filter:\s*(invert|brightness|contrast)/i);
  assert.match(dark, /prefers-reduced-motion/);
  assert.match(dark, /forced-colors/);
});
