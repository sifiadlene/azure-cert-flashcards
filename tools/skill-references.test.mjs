import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repositoryDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skillDirectory = path.join(repositoryDirectory, '.github', 'skills', 'flashcards-generator');
const referencesDirectory = path.join(skillDirectory, 'references');
const skillFiles = [
  path.join(skillDirectory, 'SKILL.md'),
  ...readdirSync(referencesDirectory).filter((name) => name.endsWith('.md')).map((name) => path.join(referencesDirectory, name)),
];
// Build outputs that are mentioned but not committed.
const generatedPaths = new Set(['api/data']);
const repositoryPathPattern = /(?<![\w/.-])(?:\.github|api|catalog|flashcards|tools|web)\/[\w./-]*|EXAM-DATE-REPORT\.md/g;

function repositoryPaths(text) {
  return [...new Set(text.match(repositoryPathPattern) ?? [])]
    .map((match) => match.replace(/[./]+$/, ''))
    .filter((match) => !generatedPaths.has(match));
}

test('the skill has frontmatter whose name matches its folder', () => {
  const skill = readFileSync(path.join(skillDirectory, 'SKILL.md'), 'utf8');
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(skill)?.[1] ?? '';
  assert.match(frontmatter, /^name: flashcards-generator$/m);
  assert.match(frontmatter, /^description: .{50,1024}$/m);
});

for (const file of skillFiles) {
  const relativeFile = path.relative(repositoryDirectory, file).replaceAll('\\', '/');

  test(`${relativeFile} references only existing repository paths`, () => {
    const text = readFileSync(file, 'utf8');
    const missing = repositoryPaths(text).filter((candidate) => !existsSync(path.join(repositoryDirectory, candidate)));
    assert.deepEqual(missing, []);
  });

  test(`${relativeFile} links only to existing files`, () => {
    const text = readFileSync(file, 'utf8');
    const links = [...text.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)].map((match) => match[1]).filter((target) => !/^[a-z]+:/i.test(target));
    const missing = links.filter((target) => !existsSync(path.resolve(path.dirname(file), target)));
    assert.deepEqual(missing, []);
  });
}

test('the skill names every CLI it relies on', () => {
  const text = skillFiles.map((file) => readFileSync(file, 'utf8')).join('\n');
  for (const command of [
    'node tools/validate-flashcard-quality.mjs',
    'npm run build:data',
    'node tools/translate-decks.mjs --deck',
    'node tools/refresh-study-guide-dates.mjs',
    'node tools/sync-study-guide-public.mjs',
    'node tools/generate-exam-date-report.mjs',
    'node tools/validate-exam-data.mjs',
  ]) {
    assert.ok(text.includes(command), `Missing command: ${command}`);
  }
});

test('the skill path tests can detect missing files', () => {
  assert.deepEqual(repositoryPaths('Run `tools/missing-script.mjs` and see web/public/data/{slug}.json.'), ['tools/missing-script.mjs', 'web/public/data']);
});
