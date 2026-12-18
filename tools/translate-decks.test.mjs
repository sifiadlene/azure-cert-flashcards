import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { translateDeck } from './translate-decks.mjs';
import { checkTranslatedDeck, missingLiterals } from './translation-literals.mjs';

const englishDeck = {
  exam: { slug: 'dp800', title: 'SQL AI Developer' },
  questions: [
    {
      id: 'dp800-1',
      promptHtml: 'Readers block writers. Which <b>option</b> changes READ COMMITTED reads?',
      options: [
        { key: 'A', label: 'Change readers to READ UNCOMMITTED' },
        { key: 'B', label: 'Use VECTORPROPERTY to read the vector property' },
        { key: 'C', label: 'Use a & b < c with varbinary' },
      ],
      correctOption: 'B',
      correctLabel: 'Use VECTORPROPERTY to read the vector property',
      rationaleHtml: 'VECTORPROPERTY returns metadata.<br><br>Reference: <a href="https://learn.microsoft.com/READ_UNCOMMITTED">Microsoft Learn</a>',
      extraHtml: 'Grant least privilege.',
    },
  ],
};

// Mimics the observed corruption: unprotected literals are localized; notranslate spans are kept.
const CORRUPTIONS = [
  ['READ UNCOMMITTED', 'LIRE NON ENGAGÉ'],
  ['VECTORPROPERTY', 'la propriété VECTOR'],
  ['varbinary', 'varbinaire'],
  ['Use', 'Utilisez'],
];

function fakeTranslate(text) {
  return text
    .split(/(<span class="notranslate">[\s\S]*?<\/span>|<[^>]*>)/)
    .map((part) => (part.startsWith('<')
      ? part
      : CORRUPTIONS.reduce((value, [from, to]) => value.replaceAll(from, to), part)))
    .join('');
}

async function withDeck(run) {
  const directory = mkdtempSync(path.join(tmpdir(), 'translate-decks-'));
  const originalFetch = globalThis.fetch;
  const requests = [];
  globalThis.fetch = async (url, init) => {
    requests.push(new URL(url).searchParams.get('textType'));
    const texts = JSON.parse(init.body).map(({ Text }) => Text);
    return { ok: true, json: async () => texts.map((text) => ({ translations: [{ text: fakeTranslate(text) }] })) };
  };
  try {
    const deckPath = path.join(directory, 'dp800.json');
    const outputPath = path.join(directory, 'dp800-fr.json');
    writeFileSync(deckPath, JSON.stringify(englishDeck));
    return await run({ deckPath, outputPath, requests });
  } finally {
    globalThis.fetch = originalFetch;
    rmSync(directory, { recursive: true, force: true });
  }
}

test('translateDeck keeps technical literals, markup and answer labels intact', async () => {
  await withDeck(async ({ deckPath, outputPath, requests }) => {
    await translateDeck(deckPath, outputPath, 'key', 'region', true);
    const [question] = JSON.parse(readFileSync(outputPath, 'utf8')).questions;

    assert.equal(question.options[0].label, 'Change readers to READ UNCOMMITTED');
    assert.equal(question.options[1].label, 'Utilisez VECTORPROPERTY to read the vector property');
    assert.equal(question.options[2].label, 'Utilisez a & b < c with varbinary');
    assert.equal(question.correctLabel, question.options[1].label);
    assert.match(question.rationaleHtml, /href="https:\/\/learn\.microsoft\.com\/READ_UNCOMMITTED"/);
    assert.doesNotMatch(JSON.stringify(question), /notranslate/);
    assert.deepEqual(requests, ['html', 'plain']);
  });
});

test('checkTranslatedDeck reports lost literals and mismatched answers, and accepts reordered acronyms', () => {
  const corrupted = structuredClone(englishDeck);
  const [question] = corrupted.questions;
  question.options[0].label = 'Changer les lecteurs pour LIRE NON ENGAGÉ';
  question.correctLabel = 'Utilisez la propriété VECTOR pour lire la propriété vector';

  const issues = checkTranslatedDeck(englishDeck, corrupted);
  assert.ok(issues.some((issue) => issue.includes('option A: missing READ, UNCOMMITTED')));
  assert.ok(issues.some((issue) => issue.includes('correctLabel: missing VECTORPROPERTY')));
  assert.ok(issues.some((issue) => issue.includes('does not match option B')));

  assert.deepEqual(checkTranslatedDeck(englishDeck, englishDeck), []);
  assert.deepEqual(missingLiterals('Call the REST API', 'Appelez l’API REST'), []);
  assert.deepEqual(missingLiterals('Grant least privilege', 'Appliquez le moindre privilège'), []);
});
