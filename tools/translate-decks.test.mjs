import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { translateDeck } from './translate-decks.mjs';
import { checkTranslatedDeck, missingLiterals, protectLiterals, restoreLiterals } from './translation-literals.mjs';

const englishDeck = {
  exam: { slug: 'dp800', title: 'SQL AI Developer' },
  questions: [
    {
      id: 'dp800-1',
      promptHtml: 'Readers block writers. Which <b>&quot;option&quot;</b> changes READ COMMITTED reads?',
      options: [
        { key: 'A', label: 'Change readers to READ UNCOMMITTED' },
        { key: 'B', label: 'Use VECTORPROPERTY to read the vector property' },
        { key: 'C', label: 'Use a & b < c with varbinary' },
      ],
      correctOption: 'B',
      correctLabel: 'Use VECTORPROPERTY to read the vector property',
      rationaleHtml: 'VECTORPROPERTY returns &quot;metadata&quot;.<br><br>Reference: <a href="https://learn.microsoft.com/READ_UNCOMMITTED">Microsoft Learn</a>',
      extraHtml: 'Grant&nbsp;least privilege.',
    },
  ],
};

// Mimics the observed corruption: unprotected literals are localized; notranslate spans are kept.
const CORRUPTIONS = [
  ['READ UNCOMMITTED', 'LIRE NON ENGAGÉ'],
  ['VECTORPROPERTY', 'la propriété VECTOR'],
  ['varbinary', 'varbinaire'],
  ['Use', 'Utilisez'],
  ['to read the vector property', 'pour lire l&#39;API &quot;vectorielle&quot;&nbsp;&copy; &#x1F4A1; &amp;quot;'],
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
    assert.equal(question.options[1].label, `Utilisez VECTORPROPERTY pour lire l'API "vectorielle"\u00a0\u00a9 \u{1F4A1} &quot;`);
    assert.equal(question.options[2].label, 'Utilisez a & b < c with varbinary');
    assert.equal(question.correctLabel, question.options[1].label);
    assert.equal(question.promptHtml, englishDeck.questions[0].promptHtml);
    assert.equal(question.rationaleHtml, englishDeck.questions[0].rationaleHtml);
    assert.equal(question.extraHtml, englishDeck.questions[0].extraHtml);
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

test('restoreLiterals restores a word break the translator drops next to a protected literal', () => {
  assert.equal(
    restoreLiterals('les <span class="notranslate">YAML</span>composants et l’<span class="notranslate">API</span>'),
    'les YAML composants et l’API',
  );
  assert.equal(restoreLiterals('le<span class="notranslate">SDK</span>, puis'), 'le SDK, puis');
});

test('protects complete SQL clauses and rejects missing, translated or reordered short words', () => {
  for (const [clause, missing, translated, reordered] of [
    ['GROUP BY', 'GROUP', 'GROUP PAR', 'BY GROUP'],
    ['ORDER BY', 'ORDER', 'ORDER PAR', 'BY ORDER'],
    ['INSTEAD OF', 'INSTEAD', 'INSTEAD DE', 'OF INSTEAD'],
  ]) {
    assert.equal(
      protectLiterals(`SELECT ${clause} region`),
      `<span class="notranslate">SELECT</span> <span class="notranslate">${clause}</span> region`,
    );
    for (const invalid of [missing, translated, reordered]) {
      assert.deepEqual(missingLiterals(`${clause} region`, `${invalid} région`), [clause]);
    }
    assert.deepEqual(missingLiterals(`${clause} region`, `${clause} région`), []);
  }
  assert.equal(protectLiterals('Go BY rail or OF your own accord'), 'Go BY rail or OF your own accord');
  assert.deepEqual(missingLiterals('ORDER BY region', 'ORDER table BY région'), ['ORDER BY']);
});

test('allows emphasized prose negation but requires NOT in its SQL context', () => {
  const source = 'It does NOT support this, but NOT for this reason: IS NOT NULL';
  assert.equal(
    protectLiterals(source),
    'It does NOT support this, but NOT for this reason: <span class="notranslate">IS NOT NULL</span>',
  );
  assert.deepEqual(missingLiterals(source, 'Cette option ne convient PAS : IS NOT NULL'), []);
  assert.deepEqual(missingLiterals(source, 'Cette option ne convient NOT : IS NULL'), ['IS NOT NULL']);
  assert.deepEqual(missingLiterals('WHERE NOT active', 'WHERE active'), ['WHERE NOT']);
});

test('protects acronym-led mixed-case identifiers as whole tokens without freezing prose', () => {
  for (const identifier of ['IPAddress', 'XMLReader']) {
    assert.equal(protectLiterals(identifier), `<span class="notranslate">${identifier}</span>`);
    assert.deepEqual(missingLiterals(identifier, 'adresse IP'), [identifier]);
    assert.deepEqual(missingLiterals(identifier, `prefix_${identifier} ${identifier}Suffix`), [identifier]);
    assert.deepEqual(missingLiterals(identifier, `l’${identifier}`), []);
  }
  const prose = 'Ordinary Title about APIs, VMs, and VNets &NotEqualTilde;';
  assert.equal(protectLiterals(prose), prose);
});
