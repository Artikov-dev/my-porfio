// Builds the three CV PDFs (EN / UZ / RU) from the same data as the site:
//   src/lib/cvModel.ts (experience.ts + translations + cv.ts) — the same model the /resume page shows
// Usage: npm run cv   (needs Google Chrome or Edge installed; set CHROME_PATH to override)
// Output: public/cv/Artikov_CV_<LANG>.pdf + public/cv/manifest.json (hash of the input data,
// checked by tests/cv.test.mjs so a stale PDF can't slip through).
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildCvModel, CV_LANGS } from '../src/lib/cvModel.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public', 'cv');
export const LANGS = CV_LANGS;
export const cvFileName = (lang) => `Artikov_CV_${lang.toUpperCase()}.pdf`;
// Bump when the template changes, so the freshness test asks for a rebuild
const TEMPLATE_VERSION = 2;

// The page content comes from the same module the /resume page renders
export const buildModel = (lang, now = new Date()) => buildCvModel(lang, now);

export const modelsHash = (now = new Date()) =>
  createHash('sha256')
    .update(JSON.stringify({ v: TEMPLATE_VERSION, models: LANGS.map((l) => buildModel(l, now)) }))
    .digest('hex');

const esc = (s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// The site's font (Manrope, with Cyrillic), embedded so the PDF looks the same everywhere
const fontCss = () => {
  const dir = join(ROOT, 'node_modules', '@fontsource-variable', 'manrope');
  return readFileSync(join(dir, 'index.css'), 'utf8').replace(/url\(\.\/files\/([^)]+)\)/g, (_, file) => {
    const data = readFileSync(join(dir, 'files', file)).toString('base64');
    return `url(data:font/woff2;base64,${data})`;
  });
};

const renderHtml = (m, updated) => `<!doctype html>
<html lang="${m.lang}"><head><meta charset="utf-8"><title>${esc(m.name)} — CV</title>
<style>
${fontCss()}
@page { size: A4; margin: 15mm 15mm 16mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: 'Manrope Variable', sans-serif; font-size: 9.6pt; line-height: 1.5; color: #23211f; }
a { color: inherit; text-decoration: none; }
.accent { color: #1a365d; }
header { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; padding-bottom: 12px; border-bottom: 2px solid #1a365d; }
h1 { font-size: 21pt; white-space: nowrap; font-weight: 800; letter-spacing: -0.02em; line-height: 1.1; }
.title { margin-top: 4px; font-size: 10.5pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #1a365d; }
.contacts { text-align: right; font-size: 8.2pt; line-height: 1.65; color: #4a4742; white-space: nowrap; }
.contacts b { color: #23211f; font-weight: 600; }
section { margin-top: 15px; }
h2 { font-size: 8.4pt; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; color: #1a365d; display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
h2::after { content: ''; flex: 1; height: 1px; background: #d9d4cb; }
.summary p + p { margin-top: 5px; }
.job { break-inside: avoid; padding: 2px 0 8px; }
.job + .job { border-top: 1px dashed #e3ded5; padding-top: 8px; }
.job-head { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; }
.role { font-weight: 700; font-size: 10.4pt; }
.company { font-weight: 600; color: #1a365d; }
.period { font-size: 8.6pt; color: #6b665f; white-space: nowrap; }
.now { display: inline-block; margin-left: 6px; padding: 0 6px; border-radius: 8px; background: #1a365d14; color: #1a365d; font-size: 7.4pt; font-weight: 700; vertical-align: 1px; }
ul { margin-top: 4px; padding-left: 14px; }
li { margin-top: 1.5px; }
li::marker { color: #1a365d; }
.edu-head { display: flex; justify-content: space-between; gap: 12px; }
.muted { color: #4a4742; }
.skills { display: grid; grid-template-columns: 110px 1fr; gap: 3px 12px; }
.skills dt { font-weight: 700; }
.personal { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 18px; }
.personal div { break-inside: avoid; }
.personal b { display: block; font-size: 9.4pt; }
.personal span { color: #4a4742; font-size: 8.8pt; }
footer { margin-top: 18px; padding-top: 8px; border-top: 1px solid #e3ded5; display: flex; justify-content: space-between; font-size: 7.6pt; color: #8a857d; }
</style></head>
<body>
<header>
  <div>
    <h1>${esc(m.name)}</h1>
    <div class="title">${esc(m.title)}</div>
  </div>
  <div class="contacts">
    <div><b>${esc(m.contacts.phone)}</b> · <a href="mailto:${esc(m.contacts.email)}">${esc(m.contacts.email)}</a></div>
    <div><a href="https://${esc(m.contacts.website)}">${esc(m.contacts.website)}</a> · ${esc(m.contacts.location)}</div>
    <div><a href="https://github.com/${esc(m.contacts.github)}">GitHub: ${esc(m.contacts.github)}</a> · <a href="https://www.linkedin.com/in/${esc(m.contacts.linkedin)}/">LinkedIn: ${esc(m.contacts.linkedin)}</a></div>
  </div>
</header>

<section class="summary">
  <h2>${esc(m.labels.summary)}</h2>
  ${m.summary.map((p) => `<p>${esc(p)}</p>`).join('\n  ')}
</section>

<section>
  <h2>${esc(m.labels.experience)}</h2>
  ${m.jobs
    .map(
      (j) => `<div class="job">
    <div class="job-head">
      <div><span class="role">${esc(j.role)}</span> · <span class="company">${esc(j.company)}</span>${j.current ? ` <span class="now">●</span>` : ''}</div>
      <div class="period">${esc(j.period)}${j.duration ? ` (${esc(j.duration)})` : ''}</div>
    </div>
    ${j.bullets.length ? `<ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
  </div>`
    )
    .join('\n  ')}
</section>

<section>
  <h2>${esc(m.labels.education)}</h2>
  ${m.education
    .map(
      (e) => `<div class="job">
    <div class="edu-head"><div><span class="role">${esc(e.school)}</span> · <span class="muted">${esc(e.degree)}</span></div><div class="period">${esc(e.period)}</div></div>
    ${e.lines.map((l) => `<div class="muted">${esc(l)}</div>`).join('')}
  </div>`
    )
    .join('\n  ')}
</section>

<section>
  <h2>${esc(m.labels.skills)}</h2>
  <dl class="skills">${m.skills.map((s) => `<dt>${esc(s.label)}</dt><dd>${esc(s.items)}</dd>`).join('')}</dl>
</section>

<section>
  <h2>${esc(m.labels.personal)}</h2>
  <div class="personal">${m.personal.map((p) => `<div><b>${esc(p.title)}</b><span>${esc(p.text)}</span></div>`).join('')}</div>
</section>

<footer><span>${esc(m.name)} — ${esc(m.contacts.website)}</span><span>${esc(m.labels.updated)}: ${esc(updated)}</span></footer>
</body></html>`;

const findChrome = () => {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error('Chrome/Edge not found — set CHROME_PATH to the browser executable');
  return found;
};

const UPDATED_FORMAT = { en: 'en-GB', uz: 'en-GB', ru: 'ru-RU' };

const main = () => {
  const chrome = findChrome();
  const now = new Date();
  mkdirSync(OUT_DIR, { recursive: true });
  const work = mkdtempSync(join(tmpdir(), 'cv-'));
  try {
    for (const lang of LANGS) {
      const model = buildModel(lang, now);
      const updated = now.toLocaleDateString(UPDATED_FORMAT[lang], { month: 'short', year: 'numeric' });
      const htmlPath = join(work, `cv-${lang}.html`);
      writeFileSync(htmlPath, renderHtml(model, updated));
      const out = join(OUT_DIR, cvFileName(lang));
      execFileSync(chrome, [
        '--headless=new',
        '--disable-gpu',
        '--no-pdf-header-footer',
        `--user-data-dir=${join(work, 'profile')}`,
        `--print-to-pdf=${out}`,
        pathToFileURL(htmlPath).href,
      ], { stdio: 'ignore', timeout: 60_000 });
      if (!existsSync(out)) throw new Error(`Chrome did not write ${out}`);
      console.log(`✓ ${cvFileName(lang)}`);
    }
    writeFileSync(join(OUT_DIR, 'manifest.json'), JSON.stringify({ hash: modelsHash(now), generated: now.toISOString().slice(0, 10) }, null, 2) + '\n');
    console.log('✓ manifest.json');
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
};

// Run only when executed directly (tests import the helpers above)
const invokedPath = process.argv[1] ? resolve(process.argv[1]).toLowerCase() : '';
if (invokedPath === fileURLToPath(import.meta.url).toLowerCase()) main();
