#!/usr/bin/env node
// design-pro: prints em várias larguras + checagens rápidas (fallback quando não há MCP de navegador).
// Uso: node screenshot.mjs <url> [--out pasta] [--sizes 1440x900,1024x768,768x1024,390x844] [--viewport-only]
// Requer: npm i -D playwright && npx playwright install chromium

import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';

const args = process.argv.slice(2);
if (!args[0] || args[0].startsWith('--')) {
  console.error('Uso: node screenshot.mjs <url> [--out pasta] [--sizes 1440x900,390x844] [--viewport-only]');
  process.exit(2);
}
const url = args[0];
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i > -1 && args[i + 1] ? args[i + 1] : def;
};
const outDir = opt('out', '.design-pro/shots');
const sizes = opt('sizes', '1440x900,1024x768,768x1024,390x844')
  .split(',')
  .map((s) => s.split('x').map(Number));
const fullPage = !args.includes('--viewport-only');

let chromium;
try {
  // procura o playwright no projeto atual primeiro, depois globalmente
  const req = createRequire(path.join(process.cwd(), 'package.json'));
  ({ chromium } = req('playwright'));
} catch {
  try {
    ({ chromium } = await import('playwright'));
  } catch {
    console.error('Playwright não encontrado. Rode: npm i -D playwright && npx playwright install chromium');
    process.exit(1);
  }
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
let problems = 0;

for (const [w, h] of sizes) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const consoleMsgs = [];
  const failed = [];
  page.on('console', (m) => {
    if (['error', 'warning'].includes(m.type())) consoleMsgs.push(`${m.type()}: ${m.text()}`);
  });
  page.on('pageerror', (e) => consoleMsgs.push(`pageerror: ${e.message}`));
  page.on('response', (r) => {
    if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
  });

  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(800);

  const report = await page.evaluate(() => {
    const doc = document.documentElement;
    const overflowX = doc.scrollWidth > window.innerWidth + 1;
    const wide = [];
    if (overflowX) {
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (r.right > window.innerWidth + 1 && r.width > 0) {
          wide.push(`${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : ''}`);
          if (wide.length >= 5) break;
        }
      }
    }
    const smallTargets = [...document.querySelectorAll('a, button, [role="button"], input, select, textarea')]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        const inText = el.tagName === 'A' && el.closest('p, li');
        return r.width > 0 && r.height > 0 && !inText && (r.height < 44 || r.width < 44);
      }).length;
    const imgsNoAlt = [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length;
    const unnamedButtons = [...document.querySelectorAll('button, [role="button"]')]
      .filter((b) => !(b.textContent.trim() || b.getAttribute('aria-label') || b.getAttribute('aria-labelledby') || b.title)).length;
    const h1 = document.querySelectorAll('h1').length;
    return {
      overflowX, wide, smallTargets, imgsNoAlt, unnamedButtons, h1,
      lang: doc.getAttribute('lang') || '',
      title: document.title,
      height: doc.scrollHeight,
    };
  });

  const file = path.join(outDir, `${w}x${h}.png`);
  await page.screenshot({ path: file, fullPage });

  const issues = [];
  if (report.overflowX) issues.push(`rolagem horizontal (elementos: ${report.wide.join(', ') || '?'})`);
  if (report.h1 !== 1) issues.push(`${report.h1} elementos h1 (esperado: 1)`);
  if (!report.lang) issues.push('<html> sem atributo lang');
  if (!report.title) issues.push('página sem <title>');
  if (report.imgsNoAlt) issues.push(`${report.imgsNoAlt} imagem(ns) sem alt`);
  if (report.unnamedButtons) issues.push(`${report.unnamedButtons} botão(ões) sem nome acessível`);
  if (w <= 768 && report.smallTargets) issues.push(`${report.smallTargets} alvo(s) de toque menores que 44px`);
  if (consoleMsgs.length) issues.push(`console: ${consoleMsgs.slice(0, 5).join(' | ')}`);
  if (failed.length) issues.push(`requisições com erro: ${failed.slice(0, 5).join(' | ')}`);
  problems += issues.length;

  console.log(`\n[${w}x${h}] ${file} (altura total ${report.height}px)`);
  console.log(issues.length ? issues.map((i) => `  - ${i}`).join('\n') : '  ok');
  await page.close();
}

await browser.close();
console.log(`\n${problems ? `${problems} ponto(s) para revisar.` : 'Nenhum problema automático encontrado.'} Agora olhe os prints.`);
