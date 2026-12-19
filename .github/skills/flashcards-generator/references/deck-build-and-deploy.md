# Deck build and deploy preparation

Run these steps in order after `node tools/validate-flashcard-quality.mjs --file …` reports 0 errors. Commands run from the repository root unless a step says otherwise.

## 5. Build the English deck

```bash
cd web && npm run build:data
```

This reads `flashcards/*.csv`, selects the latest CSV for each slug, and writes:

- `web/public/data/decks/{slug}.json`
- `web/public/data/exams.json` (its `generatedAt` timestamp always changes)
- `catalog/supported-exam-codes.json`, and a copy in `web/public/data/`

French `*-fr.json` decks are preserved. `build:data` throws on malformed rows, so a clean run confirms the CSV structure.

Don't run `npm run validate:data` yet: it enforces English and French parity and fails until the French deck exists (step 7).

Review the outputs:

```bash
git status --short web/public/data catalog
git diff -- web/public/data/exams.json catalog/supported-exam-codes.json
```

Individual decks change only when their CSV changed.

## 6. Friendly title (new slug only)

Add the slug to `titleMap` in `web/scripts/buildFlashcardData.mjs` (for example `gh900: 'GitHub Foundations'`) so the app shows a readable title, then run `npm run build:data` again.

## 7. French deck (required for deploy)

From the repository root, install the [translation tool dependencies](../../../../tools/README.md#translate-decksmjs) and run:

```bash
npm ci
node tools/translate-decks.mjs --deck {slug}
```

This needs `AZURE_TRANSLATOR_KEY` and `AZURE_TRANSLATOR_REGION` (environment variables, or `--key` and `--region`). It writes `web/public/data/decks/{slug}-fr.json`. The Pages deploy runs `npm run validate:data`, which fails if the French deck is missing. CI does not generate or commit it for you, so commit it with the change. If you can't get translator credentials, stop and tell the user: the deck isn't deploy-ready.

The script keeps technical literals verbatim (all-caps SQL keywords such as `READ UNCOMMITTED`, function names such as `VECTORPROPERTY`, identifiers with underscores or inner capitals such as `DeployReport`, and common type names such as `varbinary`), copies each `correctLabel` from its translated option, and refuses to write a deck that loses a literal or mismatches an answer. Check a committed deck without credentials:

```bash
node tools/translate-decks.mjs --check --deck {slug}
```

Machine translation still mistranslates meaning, so review every new or changed French card before committing. Compare each card with its English source, and fix the French JSON by hand:

- Lowercase identifiers that are also English words aren't protected automatically: keep `inserted`, `deleted`, `Publish`, `Extract` and similar names literal.
- Use standard French technical terms: embedding (not "intégration" or "insertion"), least privilege → "moindre privilège", recall → "rappel", nearest neighbors → "plus proches voisins", HTTP response body → "corps de réponse", serverless → "sans serveur", commit a transaction → "valider", managed identity → "identité managée".
- Check that negations, constraints and requirements keep their meaning, and that exactly one option is still correct.

Don't re-run with `--force` after the French deck has been reviewed: it overwrites every hand correction. Only use `--force` for a deck whose English cards were mostly rewritten, and then review the whole French deck again.

## 8. Supported exam codes and API data

- Confirm `build:data` added the exam code to `catalog/supported-exam-codes.json` and that the copy in `web/public/data/` matches.
- A newly supported exam is no longer requestable. Check that no API test hardcodes the requestable or supported counts (`api/test/examCatalog.test.ts`); update any that do.
- Build the API, which copies decks and shared data into `api/data/` (not committed):

  ```bash
  cd api && npm run build
  ```

## 9. Study-guide dates and exam date report

Record Microsoft's own "Last updated on" date for the guide (`pageUpdatedOn`) in both the canonical and public snapshots, and regenerate the report:

```bash
node tools/refresh-study-guide-dates.mjs
node tools/sync-study-guide-public.mjs
node tools/generate-exam-date-report.mjs
```

- `refresh-study-guide-dates.mjs` fetches the official English guide for every exam in `web/public/data/exams.json` and replaces `catalog/study-guide-dates.json` only if every guide parses. It fails if a guide is missing or malformed: fix the cause, never hand-edit a date you didn't read from the page.
- `sync-study-guide-public.mjs` copies the snapshot to `web/public/data/study-guide-dates.json`.
- `generate-exam-date-report.mjs` updates `EXAM-DATE-REPORT.md` with the new deck.
- The refresh may also update other exams' dates. Review these changes and keep them only if they are correct, or mention them to the user.

## 10. Validation

Run everything CI runs and confirm it all passes before committing:

```bash
node tools/validate-flashcard-quality.mjs
node --test tools/
node tools/sync-study-guide-public.mjs --check
node tools/generate-exam-date-report.mjs --check
cd api && npm ci && npm test && npm run typecheck && npm run lint && npm run build
cd .. && node tools/validate-exam-data.mjs
cd web && npm ci && npm run validate:data && npm test && npm run lint
```

English structural validation alone doesn't make the deck deploy-ready: French parity, catalog consistency and the study-guide snapshot checks must pass too. `validate:data` checks French structure only, so also run `node tools/translate-decks.mjs --check --deck {slug}` and complete the bilingual review in step 7.
