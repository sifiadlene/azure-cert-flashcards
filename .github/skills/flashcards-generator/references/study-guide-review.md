# Study-guide review and date display

Run this after the deck, French deck and study-guide dates are final (workflow steps 1–10).

## Review the deck against the official guide

Compare the final deck with the official English study guide for the exam:

- the guide URL and its revision (the page's "Last updated on" date, `pageUpdatedOn` in `catalog/study-guide-dates.json`)
- objective-effective dates, and current versus upcoming objectives
- the published domain weights, if any
- the verified change log, if the guide has one
- for each domain, the number of cards and the topic tags that cover it
- every unresolved gap: a missing objective, unverified evidence, or a domain that is under-covered

Don't claim alignment while any coverage or evidence gap remains, and never invent historical evidence.

## Record the review

Add or replace the exam's entry in `catalog/study-guide-reviews.json` only after the review is complete. Follow the schema of the existing entries:

| Field | Value |
|---|---|
| `code` | Exam code, for example `AZ-104` |
| `guideUrl` | `https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/{code-lowercase}` |
| `guideUpdatedOn` | Microsoft's page date (`pageUpdatedOn`), never the review date |
| `deckVersion` | The date in the final CSV file name |
| `reviewedOn` | The date you actually did the review |
| `status` | `aligned` only with no gaps; otherwise `gaps` |
| `reviewEvidence` | `objectivesEffectiveOn`, `objectiveState`, `publishedDomainWeights`, `verifiedChangeLog`, `deckCoverage` (`domain`, `cardCount`, `topicTags`) and `evidenceGaps` |

Then run `cd web && npm run build:data` to copy the file to `web/public/data/study-guide-reviews.json`, and `node tools/sync-study-guide-public.mjs --check` to validate both copies.

The app shows a review status only when the record matches both the current guide revision and deck version. A later guide or deck change hides it automatically.

## Check the date display

Start the web app (`cd web && npm run dev`) and select the exam. In both **solo** and **challenge** setup, in **English** and **French**, check that:

- the deck generation date matches the CSV file name
- the study-guide date matches Microsoft's "Last updated on" date
- the review status (if recorded) shows `reviewedOn` and says "gaps" when gaps remain

Don't close the exam request issue until these checks pass.
