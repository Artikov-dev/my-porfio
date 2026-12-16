import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LANGS, buildModel, cvFileName, modelsHash } from '../scripts/build-cv.mjs';

const cvDir = fileURLToPath(new URL('../public/cv/', import.meta.url));

test('the CV PDFs are up to date with the site data (otherwise run `npm run cv`)', () => {
  const manifest = JSON.parse(readFileSync(cvDir + 'manifest.json', 'utf8'));
  assert.equal(manifest.hash, modelsHash(), 'CV data changed since the PDFs were built — run `npm run cv` and commit public/cv');
  for (const lang of LANGS) assert.ok(existsSync(cvDir + cvFileName(lang)), `missing ${cvFileName(lang)}`);
});

test('every job on the CV has bullet points in every language', () => {
  for (const lang of LANGS) {
    for (const job of buildModel(lang).jobs) {
      assert.ok(job.bullets.length > 0, `${lang}: no bullet points for ${job.company}`);
      assert.ok(!job.role.includes('_role'), `${lang}: untranslated role ${job.role}`);
    }
  }
});

test('CV durations and the years placeholder are filled in', () => {
  const ru = buildModel('ru', new Date(2026, 11, 16));
  const anorbank = ru.jobs.find((j) => j.company === 'Anorbank');
  assert.equal(anorbank.duration, '3 месяца');
  assert.ok(ru.summary[0].includes('более 2 лет'));
  assert.ok(!buildModel('en').summary.join(' ').includes('{years}'));
});
