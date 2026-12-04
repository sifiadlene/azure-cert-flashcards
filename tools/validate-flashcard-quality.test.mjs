import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { checkDeckSource, validateFlashcardQuality } from './validate-flashcard-quality.mjs';

const HEADER = 'Front,Back,Extra,Tags';
const OPTIONS = ['Azure Firewall', 'Network Groups', 'App Gateway v2'];

function card(index, { letter = 'ABC'[index % 3], options = OPTIONS, back, tags = 'AZ-104 Networking Firewall', front } = {}) {
  const keyed = options.map((label, i) => `${'ABC'[i]}) ${label}`);
  const correct = options['ABC'.indexOf(letter)];
  return [
    front ?? `"Question ${index} with a scenario and constraints.<br><br>${keyed.join('<br>')}"`,
    `"${back ?? `${letter}) ${correct}`}<br><br>Reference: <a href=""https://learn.microsoft.com"">Docs</a>"`,
    '"Compare the alternatives, explain why the others fail."',
    tags,
  ].join(',');
}

function deck(count, overrides = () => ({})) {
  return [HEADER, ...Array.from({ length: count }, (_, i) => card(i, overrides(i)))].join('\n');
}

const check = (source, file = 'az104_flashcards_2026-12-04.csv') => checkDeckSource(source, file).errors;

test('a balanced, well-formed deck passes', () => {
  assert.deepEqual(check(deck(30)), []);
});

test('rejects option labels that are not exactly A), B) or C)', () => {
  const bad = `"Q<br><br>A) One<br>B> Two<br>C) Three"`;
  assert.match(check(deck(3, (i) => (i === 0 ? { front: bad } : {}))).join('\n'), /row 2: Option is not in A\/B\/C format/);
});

test('rejects duplicate or out-of-order option labels', () => {
  const duplicate = `"Q<br><br>A) One<br>A) Two<br>C) Three"`;
  assert.match(check(deck(3, (i) => (i === 0 ? { front: duplicate } : {}))).join('\n'), /row 2: Options must be labeled A\), B\) and C\) in order/);
});

test('rejects a row that ends inside a quoted field', () => {
  const source = [HEADER, card(0, { tags: '"AZ-104 Networking Firewall' })].join('\n');
  assert.match(check(source).join('\n'), /row 2: Unterminated quoted field/);
});

test('requires the Back to repeat the Front option text exactly, with any justification after <br>', () => {
  assert.match(check(deck(3, (i) => (i === 0 ? { back: 'A) Paraphrased firewall' } : {}))).join('\n'), /row 2: Back answer does not exactly match option A\)/);
  assert.match(check(deck(3, (i) => (i === 0 ? { back: 'A) Azure Firewall Manager' } : {}))).join('\n'), /row 2: Back answer does not exactly match option A\)/);
  assert.deepEqual(check(deck(3, (i) => (i === 0 ? { back: 'A) Azure Firewall<br>It inspects TLS.' } : {}))), []);
});

test('rejects empty fields, duplicate fronts and tags without the exam code', () => {
  const source = [HEADER, card(0), card(0), card(1, { tags: 'Networking Firewall' }), '"Q<br><br>A) a<br>B) b<br>C) c","A) a","",AZ-104 X Y'].join('\n');
  const errors = check(source).join('\n');
  assert.match(errors, /row 3: Duplicate Front field/);
  assert.match(errors, /row 4: Tags must be "AZ-104 Domain Topic"/);
  assert.match(errors, /row 5: Empty Extra field/);
});

test('rejects a correct option longer than 1.6x the median option length on any deck size', () => {
  const options = ['Azure Firewall Premium with TLS inspection', 'NSG rules', 'App Gateway'];
  assert.match(check(deck(1, () => ({ letter: 'A', options }))).join('\n'), /more than 1.6x the median/);
});

test('ignores HTML markup when measuring option length', () => {
  const options = ['<b>NSG</b>', 'ASG', 'UDR'];
  assert.deepEqual(check(deck(1, () => ({ letter: 'A', options }))), []);
});

test('enforces deck-wide letter and longest-answer shares from 30 cards', () => {
  const allA = check(deck(30, () => ({ letter: 'A' }))).join('\n');
  assert.match(allA, /Correct answer is A on 30\/30 cards/);
  assert.match(allA, /Correct answer is B on 0\/30 cards/);

  const longestAt = (letter) => OPTIONS.map((label, i) => ('ABC'[i] === letter ? `${label} Pro` : label));
  assert.match(check(deck(30, (i) => ({ letter: 'ABC'[i % 3], options: longestAt('ABC'[i % 3]) }))).join('\n'),
    /Correct answer is the longest option on 30\/30 cards/);
});

test('skips deck-wide shares below 30 cards', () => {
  assert.deepEqual(check(deck(29, () => ({ letter: 'A' }))), []);
});

test('reports malformed CSV structure instead of throwing', () => {
  assert.match(check('Front,Back\nx,y').join('\n'), /Unexpected CSV header/);
  assert.match(check(`${HEADER}\na,b,c`).join('\n'), /Expected 4 columns, found 3/);
});

test('checks the latest deck per exam and ratchets the exceptions list', (t) => {
  const directory = mkdtempSync(path.join(tmpdir(), 'flashcard-quality-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const exceptionsPath = path.join(directory, 'exceptions.json');
  const write = (name, source) => writeFileSync(path.join(directory, name), source);
  const run = (files) => {
    writeFileSync(exceptionsPath, JSON.stringify({ files }));
    return validateFlashcardQuality({ flashcardsDirectory: directory, exceptionsPath });
  };

  write('az104_flashcards_2026-01-01.csv', deck(30, () => ({ letter: 'A' })));
  write('az104_flashcards_2026-12-04.csv', deck(30, () => ({ letter: 'A' })));
  write('ai900_flashcards_2026-12-04.csv', deck(30).replaceAll('AZ-104', 'AI-900'));

  const strict = run([]);
  assert.deepEqual(strict.checked.sort(), ['ai900_flashcards_2026-12-04.csv', 'az104_flashcards_2026-12-04.csv']);
  assert.match(strict.errors.join('\n'), /az104_flashcards_2026-12-04\.csv: Correct answer is A/);

  const excepted = run(['az104_flashcards_2026-12-04.csv']);
  assert.deepEqual(excepted.errors, []);
  assert.deepEqual(excepted.skipped, ['az104_flashcards_2026-12-04.csv']);

  assert.match(run(['az104_flashcards_2026-01-01.csv']).errors.join('\n'), /is not the latest deck/);
  assert.match(run(['ai900_flashcards_2026-12-04.csv']).errors.join('\n'), /Now passes all checks/);

  writeFileSync(exceptionsPath, JSON.stringify({ files: [] }));
  const single = validateFlashcardQuality({ files: [path.join(directory, 'ai900_flashcards_2026-12-04.csv')], flashcardsDirectory: directory, exceptionsPath });
  assert.deepEqual(single.checked, ['ai900_flashcards_2026-12-04.csv']);
});

test('rejects exceptions that are not in the baseline list', (t) => {
  const directory = mkdtempSync(path.join(tmpdir(), 'flashcard-baseline-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const exceptionsPath = path.join(directory, 'exceptions.json');
  const baselineExceptionsPath = path.join(directory, 'baseline.json');
  writeFileSync(path.join(directory, 'az104_flashcards_2026-12-04.csv'), deck(30, () => ({ letter: 'A' })));
  writeFileSync(exceptionsPath, JSON.stringify({ files: ['az104_flashcards_2026-12-04.csv'] }));
  const run = (files) => {
    writeFileSync(baselineExceptionsPath, JSON.stringify({ files }));
    return validateFlashcardQuality({ flashcardsDirectory: directory, exceptionsPath, baselineExceptionsPath }).errors;
  };

  assert.match(run(['az104_flashcards_2026-01-01.csv']).join('\n'), /az104_flashcards_2026-12-04\.csv: New exceptions are not allowed/);
  assert.deepEqual(run(['az104_flashcards_2026-12-04.csv', 'ai900_flashcards_2026-03-24.csv']), []);
});

test('every committed latest deck passes or is a listed exception', () => {
  assert.deepEqual(validateFlashcardQuality().errors, []);
});
