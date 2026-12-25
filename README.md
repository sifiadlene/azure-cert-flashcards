---
title: Azure and GitHub Certification Flashcards
description: Anki-compatible and browser-based practice decks for Azure and GitHub certification exams
ms.date: 2026-12-25
---

## Overview

High-quality, exam-realistic flashcards for Azure and GitHub certifications, designed for both Anki import and browser-based practice.

**🌐 [Try the live practice app](https://sifiadlene.github.io/azure-cert-flashcards/)**

## Available Flashcard Decks

All source decks live in [flashcards](flashcards):

- AB-100: Agentic AI Business Solutions Architect
- AI-102: Microsoft Azure AI Engineer Associate
- AI-103: Developing AI Apps and Agents on Azure
- AI-200: Azure AI Cloud Developer Associate
- AI-300: Operationalizing Machine Learning and Generative AI Solutions
- AI-900: Microsoft Azure AI Fundamentals
- AZ-104: Microsoft Azure Administrator
- AZ-204: Developing Solutions for Microsoft Azure
- AZ-305: Designing Microsoft Azure Infrastructure Solutions
- AZ-400: Designing and Implementing Microsoft DevOps Solutions
- AZ-500: Microsoft Azure Security Technologies
- AZ-700: Designing and Implementing Microsoft Azure Networking Solutions
- AZ-900: Microsoft Azure Fundamentals
- DP-300: Administering Microsoft Azure SQL Solutions
- DP-700: Implementing Data Engineering Solutions Using Microsoft Fabric
- DP-800: Developing AI-Enabled Database Solutions
- DP-900: Microsoft Azure Data Fundamentals
- GH-300: GitHub Copilot
- GH-900: GitHub Foundations

## Features

See the [exam date report](EXAM-DATE-REPORT.md) for each available deck's latest
generation date, official study-guide update date, and published exam-objective
effective dates.

- Browser practice website with exam selection
- Practice mode with immediate answer reveal
- Timed quiz mode with end-of-session scoring
- Multiplayer challenges
- Domain and topic filtering
- Missed-question review stored locally in the browser
- Requests for Microsoft Learn practice-assessment exams that do not yet have a deck
- Anki-compatible CSV source files for offline study

## Project Structure

- [flashcards](flashcards): source CSV decks
- [web](web): static React application for online practice
- [web/scripts/buildFlashcardData.mjs](web/scripts/buildFlashcardData.mjs): CSV-to-JSON build pipeline
- [tools/translate-decks.mjs](tools/translate-decks.mjs): Azure AI Translator script for French deck generation
- [catalog/microsoft-learn-practice-assessments.json](catalog/microsoft-learn-practice-assessments.json): versioned Microsoft Learn practice-assessment catalog
- [api](api): Azure Functions API for multiplayer challenges and exam requests
- [bicep](bicep): Azure infrastructure and operations guidance
- [.github/skills/flashcards-generator](.github/skills/flashcards-generator/SKILL.md): Agent Skill for generating and updating flashcard decks
- [tools/validate-flashcard-quality.mjs](tools/validate-flashcard-quality.mjs): flashcard CSV format and answer-balance checks

## Exam Catalog and Requests

The request list is the checked-in Microsoft Learn practice-assessment catalog
minus exams with supported decks. It does not cover every Microsoft exam.
Neither the browser nor the API scrapes Microsoft Learn at runtime.

After the catalog workflow is published and configured, it checks the source
weekly and proposes changes only after the maintainer approves that candidate.
A successful canary only verifies the approval gate; it does not refresh the
catalog. To update a stale request list, follow the
[normal-run recovery procedure](tools/README.md#refresh-a-stale-request-list).
Check the source and validate the current copies locally from the repository
root:

```bash
node tools/refresh-exam-catalog.mjs --check
node --test tools/exam-catalog.test.mjs tools/exam-catalog-workflow.test.mjs
node api/scripts/copyDecks.mjs
node tools/validate-exam-data.mjs
```

The check never overwrites an accepted snapshot. See the
[catalog operations guide](tools/README.md#microsoft-learn-exam-catalog) for
approval, monitoring, recovery, offline checks, and deployment verification.

## Running the Website Locally

Prerequisites:

- Node.js 22+
- Azure Functions Core Tools v4 for the local API
- Azurite for `AzureWebJobsStorage=UseDevelopmentStorage=true`

Steps:

```bash
cd web
npm install
npm run dev
```

The dev command automatically:

- reads the CSV decks from [flashcards](flashcards)
- selects the latest deck for each exam
- generates normalized JSON in [web/public/data](web/public/data)
- starts the Vite development server

The exam-request flow also needs a local API, Turnstile keys, and GitHub App
configuration. Copy [api/local.settings.json.example](api/local.settings.json.example)
to `api/local.settings.json`. Keep the official always-pass Turnstile secret for
local testing, generate a separate IP hashing key, and encode the GitHub App PEM:

```bash
openssl rand -base64 32
base64 -w 0 path/to/github-app.private-key.pem
```

Replace the remaining placeholders. Configure either
`EXAM_REQUEST_COSMOS_EMULATOR_CONNECTION_STRING` for a development emulator or
the Cosmos endpoint and a local Azure identity with data-plane access. Never
commit `api/local.settings.json`. Start the API in a second terminal:

```bash
cd api
npm install
npm start
```

Set `VITE_PUBLIC_API_BASE` and `VITE_TURNSTILE_SITE_KEY` before starting the
website. The complete local key setup and official Cloudflare test values are
in [web/README.md](web/README.md). Production secrets, GitHub App permissions,
rate limiting, alerts, rotation, and recovery are in
[bicep/README.md](bicep/README.md).

## Exam-request API

`POST /api/exam-requests` accepts only a normalized `examCode`, a UUID
`idempotencyKey`, and a Turnstile token. The API derives the issue title, Learn
URL, label, repository, and assignee from trusted configuration.

Outcomes are:

- `201` when GitHub confirms a new issue
- `200` with `reused: true` when an existing open issue is reused
- `400` for malformed JSON, an oversized body, or an invalid or stale exam
- `403` for a rejected, expired, or already-used Turnstile challenge
- `409` when the selected exam now has a supported deck
- `429` with `Retry-After` when the client reaches the daily limit
- `502` for a non-retryable GitHub response
- `503` with `Retry-After` for unavailable Turnstile, GitHub, Cosmos DB, or a
  pending concurrent request
- `500` for an unexpected internal failure

All responses are JSON with `Cache-Control: no-store` and a trace ID. The API
does not return GitHub response bodies or credentials. A success response is
never emitted before GitHub confirms the issue or reconciliation finds the
already-created issue. Before issue creation starts, the API records a durable,
non-expiring reconciliation state. Retries list open repository issues and scan
their bodies for the server marker, so a delayed GitHub result cannot trigger a
second create after the ordinary pending-reservation TTL.

## Building the Website

```bash
cd web
npm run build
```

This validates the source decks, generates the runtime data, and then builds the static frontend.

## Website MVP Scope

The current website supports:

- exam selection
- practice mode
- timed quiz mode
- domain and topic filters
- review of missed questions
- local browser progress persistence with `localStorage`
- bilingual interface (English / French) with a manual language toggle

Saved progress is device-local and does not sync across browsers or machines.

## Translating Flashcards to French

The website ships with an EN/FR language toggle. To generate French card content:

1. Create an [Azure AI Translator](https://portal.azure.com) resource
2. Install the translation tool's dependencies and run it from the repository root:

```bash
npm ci
AZURE_TRANSLATOR_KEY=<key> AZURE_TRANSLATOR_REGION=<region> node tools/translate-decks.mjs
```

This generates `{slug}-fr.json` files in [web/public/data/decks/](web/public/data/decks/). See [tools/README.md](tools/README.md) for full instructions and cost estimates.

## Importing Flashcards into Anki

1. Download the CSV file for your desired certification from [flashcards](flashcards)
2. Open Anki and select or create a deck
3. Import the CSV file
4. Configure import settings:
   - Type: Basic, or a custom type with an Extra field
   - Fields separated by: comma
   - Field mapping:
     - Field 1 → Front
     - Field 2 → Back
     - Field 3 → Extra
     - Field 4 → Tags
   - Enable HTML rendering for fields

### Recommended Custom Note Type

To include the Extra field on the back of the card:

1. In Anki, open Tools → Manage Note Types
2. Add a clone of Basic
3. Add an Extra field
4. Update the back template:

```html
{{FrontSide}}

<hr id=answer>

{{Back}}

{{#Extra}}
<br><br>
<div style="color: #666; font-size: 90%; border-left: 3px solid #ccc; padding-left: 10px; margin-top: 15px;">
  <strong>Additional Insight:</strong><br>
  {{Extra}}
</div>
{{/Extra}}
```

## Generating New Flashcards

This repository includes the [`flashcards-generator`](.github/skills/flashcards-generator/SKILL.md) Agent Skill. Copilot loads it when you ask for flashcards for an exam, or when you work on an exam request or a study-guide update issue.

Example prompts:

```text
Use the flashcards-generator skill to create flashcards for AZ-305
Generate 20 AZ-305 flashcards focusing on networking
Handle exam request issue #54 with the flashcards-generator skill
```

The skill:

- builds a topic map from the official study guide and weights coverage by domain (100 cards by default for a new deck)
- generates diverse, length-balanced questions with official references
- saves `flashcards/{exam}_flashcards_{YYYY-MM-DD}.csv` and checks it with `node tools/validate-flashcard-quality.mjs`
- builds the English and French decks, updates the catalog and study-guide dates, and runs the repository validation

CI runs `node tools/validate-flashcard-quality.mjs` on the latest deck for each exam. Legacy decks that still fail are listed in [tools/flashcard-quality-exceptions.json](tools/flashcard-quality-exceptions.json). That list can only shrink: on pull requests, CI compares it with the base branch and rejects new entries, so new or regenerated decks must pass every check.

## Deployment

GitHub Pages deployment is defined in [.github/workflows/deploy-site.yml](.github/workflows/deploy-site.yml).

The workflow runs after a successful Validate and Deploy Challenge API workflow on `main`, or manually. It installs frontend dependencies, checks the public study-guide snapshot, configures the runtime API endpoint, builds the site with the repository base path using checked-in flashcard JSON without regenerating it, and publishes the static output. Full deployments also run linting, tests, and data validation, with optional French translation when configured; manual `endpoint-cutover` deployments skip those steps.

## Contributing

README updates are proposed every Friday at 8am America/New_York by
[a review-only workflow](.github/workflows/update-readme.yml). See
[setup and safeguards](tools/README.md#weekly-readme-updates) before enabling it.

Contributions are welcome for:

- new certification decks
- improvements to existing questions
- corrections for outdated content
- website enhancements

## License

This project is provided as-is for educational purposes.

## Disclaimer

These flashcards are study aids and should be used alongside official Microsoft certification materials. They are not affiliated with or endorsed by Microsoft Corporation or GitHub.

