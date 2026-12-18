---
name: flashcards-generator
description: Generate or update exam-realistic certification flashcard decks (Anki CSV plus web app JSON) for Microsoft and GitHub exams such as AZ-104, AI-102 or GH-300. Use when asked to add flashcards for an exam, handle an exam request issue ("Request exam: XX-000"), update a deck after a study-guide change reported by a monitoring issue, or rebalance or fix an existing deck. Covers the official topic map, weighted coverage, card quality and answer balance, CSV validation, English and French deck build, catalog and study-guide dates, and the study-guide review.
---

# Flashcards generator

Generate high-quality, exam-realistic flashcards for one certification exam, and take the deck through to a deploy-ready change in this repository.

## Inputs

| Input | Required | Notes |
|---|---|---|
| Exam code | Yes | For example `AZ-305`. The deck slug is the lowercase code without the hyphen (`az305`). |
| Certification page | No | From the exam request issue or the catalog `catalog/microsoft-learn-practice-assessments.json`. |
| Practice assessment | No | May be "not listed in the catalog". Then check the [Microsoft Learn practice assessments index](https://learn.microsoft.com/en-us/credentials/certifications/practice-assessments-for-microsoft-certifications) and record whether one exists. |
| Card count | No | Default **100** for a new deck. In update mode, change only the affected cards. |
| Topic focus or difficulty | No | Only when explicitly requested. Never narrows a full deck by default. |
| Verified changed topics | Update mode only | From a monitoring issue. Do not broaden the scope beyond them. |

Derive the official English study guide from the code: `https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/{code-lowercase}` (skills measured are under `#skills-measured`). For GitHub exams, also use GitHub Docs and the official GitHub study guide. Use only official vendor sources and never invent evidence, dates, weights or topics.

## Modes

- **New deck** (exam request issue or explicit request): run the whole workflow.
- **Update** (monitoring issue with determination `changes`): edit only the cards for the verified changed topics, keep existing deck conventions, and save a new dated CSV that contains the full updated deck. If the issue's determination is `evidence-gap` or `no-change`, do not regenerate: report what evidence is still needed.
- **Rebalance or fix**: keep which answer is correct; reorder options and trim or pad text until the checks pass.

## Workflow

Copy this checklist and tick items off as you go:

```text
- [ ] 1. Topic map from the official study guide (domains, skills measured, weights, objective-effective dates, current vs upcoming)
- [ ] 2. Weighted coverage plan
- [ ] 3. Write the CSV: flashcards/{slug}_flashcards_{YYYY-MM-DD}.csv
- [ ] 4. node tools/validate-flashcard-quality.mjs --file flashcards/{file}.csv  → 0 errors
- [ ] 5. cd web && npm run build:data
- [ ] 6. New slug only: add a friendly title to titleMap in web/scripts/buildFlashcardData.mjs and rebuild
- [ ] 7. French deck: node tools/translate-decks.mjs --deck {slug}, then --check and a bilingual review of every new or changed card
- [ ] 8. Supported exam codes and API data checks
- [ ] 9. Study-guide dates and exam date report
- [ ] 10. Full validation (exam data, API and web tests)
- [ ] 11. Study-guide review record and date display checks
- [ ] 12. Commit everything together (only after the user approves)
```

### 1–2. Topic map and coverage plan

1. Extract every domain and "skills measured" subtopic from the official study guide. Record the guide revision ("Last updated on" date), objective-effective dates, and which objectives are current versus upcoming, plus any retirement or replacement notice.
2. Allocate cards to domains in proportion to the official weights. If weights are not published, allocate by the number of listed skills per domain. Every domain gets at least one card.
3. Keep every card within the extracted topics, unless the user explicitly asks for a narrow subset.

### 3. Write the cards

Read [references/card-format.md](references/card-format.md) before writing any card. It defines the CSV format, question types, distractor quality, answer balance and the self-review checklist. Then review [references/flashcard_examples.md](references/flashcard_examples.md) for exemplars and anti-examples.

Save the file as `flashcards/{slug}_flashcards_{YYYY-MM-DD}.csv` using today's date. The build always selects the latest dated CSV for each slug.

### 4. Validate the CSV

```bash
node tools/validate-flashcard-quality.mjs --file flashcards/{slug}_flashcards_{YYYY-MM-DD}.csv
```

Every rule is a hard failure: the header, four populated fields, exact `A)`/`B)`/`C)` labels (each once, in order), a Back whose text before the first `<br>` is exactly the correct option's text, unique Fronts, tags that start with the exam code, the correct option at most 1.6× the median option length, and (for 30+ cards) each answer letter at 25–42% with the correct option the longest on at most 40% of cards.

Fix every error and re-run the check until it reports 0 errors. When rebalancing, change the option order and length, never which answer is correct. Never add a new or regenerated deck to `tools/flashcard-quality-exceptions.json`. That list only holds legacy decks and can only shrink.

### 5–10. Build, translate, catalog, dates and validation

Follow [references/deck-build-and-deploy.md](references/deck-build-and-deploy.md) in order. It covers `build:data`, `titleMap`, the French deck, supported exam codes, study-guide dates, the exam date report, and the exact validation commands.

### 11. Study-guide review

Follow [references/study-guide-review.md](references/study-guide-review.md) to compare the final deck with the official objectives, record the review in `catalog/study-guide-reviews.json` only when it is complete, and check the date display in the app.

### 12. Commit

Commit the CSV, the English and French deck JSON, the regenerated manifest and catalog files, study-guide data, the report and any test updates together in one change. The deploy workflow serves committed JSON and guards against drift, so partial commits break the build. Do not commit, push, open a pull request or close the issue without the user's approval.

## Deliverable summary

When you finish, report:

- the CSV path and card count per domain against the planned weights
- the validator output (`node tools/validate-flashcard-quality.mjs`)
- the commands you ran and their results
- the study-guide revision used, the review status (`aligned` or `gaps`) and any unresolved gaps
- for Anki users, a pointer to [references/anki-import.md](references/anki-import.md)
