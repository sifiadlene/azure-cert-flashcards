# AI-103 study-guide review

Reviewed on **2026-12-29** against the official English AI-103 guide revision
dated **2026-10-31** and deck version **2026-12-29**
(`flashcards/ai103_flashcards_2026-12-29.csv`, 100 cards).

The guide is current, not upcoming. It shows one objective set, skills
measured as of **2026-04-16**. Its boilerplate says it includes two versions of
the objectives, but no second or upcoming set is shown, and the guide has no
change log.

Deck version 2026-12-29 republishes the 2026-08-29 deck with answer options
reordered and some option wording rebalanced under issue `#62`. No cards were
added, corrected, or removed, and prompts, tags, explanations, and extra notes
are unchanged. Card counts and row references below therefore come from
`flashcards/ai103_flashcards_2026-08-29.csv`. The 2026-12-29 file was not
present in the reviewed checkout, so this was not independently verified.

This review was redone against the live guide; it is not a re-dated copy of the
[2026-11-08 review](../2026-11-08/ai-103-study-guide-review.md). The specific
gaps that review found are all still open, along with the other partial areas
listed below. The deck is not labeled aligned.

## Revision evidence

The live [English AI-103 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103)
displays `Last updated on 2026-10-31` (`2026-10-31T01:16:00.000Z`), matching
`pageUpdatedOn` in `catalog/study-guide-dates.json`. Its `updated_at` metadata
is `2026-11-30T22:40:00Z` and `ms.date` is `2026-03-31`. Neither was
substituted for the displayed date.

The Skills measured section was compared as text (markup removed, whitespace
normalized) between the live page and these Internet Archive captures of the
same URL. All are identical:

| Capture | Displayed date | `updated_at` |
| --- | --- | --- |
| [2026-10-02](http://web.archive.org/web/20261002002515/https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103) | 2026-04-14 | 2026-07-07T18:58:00Z |
| [2026-11-15](http://web.archive.org/web/20261115161747/https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103) | 2026-10-31 | 2026-11-05T22:08:00Z |
| [2026-12-08](http://web.archive.org/web/20261208230052/https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103) | 2026-10-31 | 2026-11-30T22:40:00Z |
| [2026-12-13](http://web.archive.org/web/20261213043139/https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103) | 2026-10-31 | 2026-11-30T22:40:00Z |

No objective or weighting change is verified. Microsoft publishes no historical
diff, so these captures cannot rule out edits between capture dates.

One correction to the 2026-11-08 review: it described the AI Skills Navigator
Practice Assessment tip and the Exam Prep video link as removed. The
2026-10-02 capture has neither, and the live page has both, so they were added
after October 2. Both are page resources, not objectives.

## Published objective ranges

| Domain | Published range | Cards (rows) |
| --- | --- | --- |
| Plan and manage an Azure AI solution | 25–30% | 28 (1–28) |
| Implement generative AI and agentic solutions | 30–35% | 33 (29–61) |
| Implement computer vision solutions | 10–15% | 13 (62–74) |
| Implement text analysis solutions | 10–15% | 13 (75–87) |
| Implement information extraction solutions | 10–15% | 13 (88–100) |

Counts use each card's primary domain tag (`PlanManage`, `GenerativeAI`,
`ComputerVision`, `TextAnalysis`, `InformationExtraction`) and cover all 100
cards. Each count falls within its domain's range, but the proportions alone
don't show complete objective coverage.

## Current objective-to-card assessment

Objectives are from the official guide under "Skills measured as of April 16,
2026." Card rows are one-based CSV data rows, not counting the header.
"Partial" means a card is relevant but doesn't test every part of the
objective. "Gap" means no card directly tests it. All 64 objectives were
checked.

| Official objective | Card rows | Assessment |
| --- | --- | --- |
| **Plan and manage an Azure AI solution (25–30%)** | | |
| Choose an appropriate model for each task, including LLMs, small language models, multimodal models, and Foundry Tools | 1, 2, 69, 78 | Partial: small-model, multimodal-model, and Foundry Tools choices are covered. No card compares an LLM with a Foundry Tool for the same task. |
| Choose the appropriate Foundry services for generative tasks, grounding, vector search, agent workflows, or multimodal processing | 3, 8, 69, 88 | Partial: grounding/search, project, and multimodal-extraction service choices are covered. |
| Choose an appropriate method for retrieval and indexing | 4, 5 | Partial: hybrid retrieval and incremental indexing are covered. |
| Choose appropriate memory, tool, and knowledge integration services for agent solutions | 6, 7, 95 | Partial: persistent conversation store, least-privilege retrieval tool, and knowledge tool are covered. |
| Design Azure infrastructure for AI apps and agent-based solutions | 18, 25 | Partial: private networking and multi-region deployments are covered. No card tests overall infrastructure design. |
| Choose appropriate deployment options | 9, 10 | Partial: provisioned and serverless API deployments are covered. |
| Configure model and agent deployments | 8, 12, 37 | Partial: project organization and environment-specific endpoint and deployment settings are covered. Agent deployment configuration isn't explicit. |
| Integrate Foundry projects with CI/CD pipelines | 11, 12 | Partial: versioned assets, automated promotion, and environment parameters are covered. |
| Manage quotas, scaling, rate limits, and cost footprints for model and agent workloads | 13, 14, 25, 53 | Partial: throttling, token cost, regional quota, and usage attribution are covered. |
| Monitor model performance, drift, safety events, and grounding quality | 15, 26, 28 | Partial: grounding quality, latency/token regressions, and model comparison are covered. **No card tests drift or safety-event monitoring.** |
| Monitor data ingestion quality, search index health, and relevance performance | 15, 16, 94 | Partial: ingestion status, retrieval relevance, and preprocessing quality are covered. |
| Configure security, including managed identity, private networking, keyless credentials, and role policies | 17, 18, 61 | Partial: managed identity, private endpoints, and security-trimmed retrieval are covered. **Role policies appear only alongside managed identity in card 17.** |
| Configure safety filters, guardrails, risk detection, and content moderation | 19, 20, 86 | Partial: custom blocklists, Prompt Shields, and safety classification are covered. Content-filter category and severity settings aren't tested. |
| Apply responsible AI instrumentation, including evaluators, safety evaluations, and explanation tooling | 21, 34, 35, 36 | Partial: evaluators and safety evaluations are covered. **No card tests explanation tooling.** |
| Implement auditing through trace logging, provenance metadata, and approval workflows | 22, 23 | Partial: trace logging with provenance and an approval gate are covered. |
| Govern agent behavior with oversight modes, constraints, and tool-access controls | 23, 24, 27 | Partial: approval before action, read-only tools, and semiautonomous mode are covered. |
| **Implement generative AI and agentic solutions (30–35%)** | | |
| Deploy and consume LLMs, small models, code models, and multimodal models | 1, 2, 9, 10, 29 | Partial: no card covers code models. |
| Implement RAG in an application | 30, 31, 59, 60, 61 | Partial: grounded answers, chunking, abstention, re-embedding, and security trimming are covered. |
| Design workflows, tool-augmented flows, and multistep reasoning pipelines | 32, 55 | Partial: a multistep tool workflow and hybrid rules/LLM flow are covered. |
| Evaluate models and apps, including detecting fabrications, relevance, quality, and safety | 28, 34, 35, 36, 56 | Partial: groundedness, relevance, adversarial cases, and production-derived test sets are covered. |
| Integrate generative workflows into applications by using Foundry SDKs and connectors | 29 | Partial: the Foundry SDK is covered. Connectors aren't explicit. |
| Configure an application to connect to a Foundry project | 29, 37 | Partial: project configuration and externalized endpoint and deployment values are covered. |
| Define agent roles, goals, conversation-tracking approach, and tool schemas | 38, 39, 42 | Partial: tool schemas and per-conversation threads are covered. Roles and goals appear only in a multi-agent scenario. |
| Build agents that integrate retrieval, function-calling, and conversation memory | 6, 39, 40 | Partial: retrieval and function tools plus conversation threads are covered. |
| Integrate agent tools, including APIs, knowledge stores, search, content understanding, and custom functions | 38, 40, 57, 95 | Partial: API, search, and knowledge tools are covered. Content Understanding as an agent tool isn't explicit. |
| Implement orchestrated multi-agent solutions | 42, 43 | Partial: orchestrated handoffs and loop termination are covered. |
| Build autonomous or semiautonomous workflows with safeguards and approval flow controls | 23, 27, 41, 44 | Partial: deterministic checks and approval gates are covered. |
| Integrate monitoring into deployed agents, evaluate agent behavior, and perform error analysis | 45, 46, 58 | Partial: correlated traces, tool-call error analysis, and retry handling are covered. |
| Tune generation behavior, such as prompt engineering and adjusting model parameters | 47, 48, 49 | Partial: temperature and delimiting untrusted data are covered. |
| Implement model reflection, chain-of-thought evaluations, and self-critique loops | 50, 51 | Partial: reflection loops and their limits are covered. Chain-of-thought evaluation isn't explicit. |
| Set up observability by implementing tracing, token analytics, safety signals, and latency breakdowns | 26, 45, 52, 53 | Partial: tracing, token analytics, and latency spans are covered. Safety signals aren't explicit. |
| Orchestrate multiple models, flows, or hybrid LLM and rules engines | 54, 55 | Partial: a policy-based model router and rules engine plus LLM are covered. |
| **Implement computer vision solutions (10–15%)** | | |
| Implement a solution that generates images from text prompts and reference media | 62 | Partial: text-to-image only. **Reference-media conditioning isn't tested.** |
| Implement a solution that generates videos from text prompts and reference media | 64 | Partial: text plus reference image is covered. |
| Configure image-editing workflows, including inpainting, mask-based edits, and prompt-driven modifications | 63 | Partial: mask-based inpainting is covered. **Prompt-driven modifications aren't explicit.** |
| Implement workflows to edit generated videos | 65 | Partial: segment-level editing of generated video is covered. |
| Select and apply appropriate generation and editing controls provided by the platform | 63, 64, 65 | Partial: only the mask in card 63 is tested as a control. **Other platform controls, such as duration or style, appear only in card explanations.** |
| Build a solution that analyzes visual context by using multimodal models | 2, 68 | Partial: multimodal image-and-text reasoning is covered. |
| Configure apps to produce concise or detailed captions for single or multiple images | 66, 67 | Partial: concise and extended descriptions of a single image are covered. **Multiple-image captioning isn't tested.** |
| Implement a solution that enables question-answering grounded in visual evidence | 68 | Partial: visual question answering is covered. |
| Configure generation of alt-text and extended image descriptions aligned to accessibility guidelines | 66, 67 | Partial: alt text and extended descriptions are covered. |
| Implement visual understanding by configuring Azure Content Understanding in Foundry Tools to extract visual characteristics | 69 | Partial: service selection is covered. Analyzer configuration isn't explicit. |
| Implement video analysis workflows to process and interpret video segments | 73 | Partial: temporal segment processing is covered. |
| Configure single-task and pro-mode Content Understanding pipelines | 70, 71 | Partial: choosing between the two modes is covered. |
| Implement solutions that identify objects, components, or regions within images or video | 72 | Partial: object detection with regions is covered. |
| Implement filters to classify unsafe or disallowed visual content | — | **Gap: no card directly tests this.** |
| Detect and mitigate indirect prompt injection by using embedded text in images | 74 | Partial: identifying the threat is tested. Mitigations appear only in the explanation. |
| Enforce visual policy rules, such as applying watermarks, flagging prohibited symbols, upholding brand usage requirements, and detecting potentially inappropriate content | — | **Gap: no card directly tests this.** Card 62 mentions brand and provenance controls only in its explanation. |
| **Implement text analysis solutions (10–15%)** | | |
| Implement solutions to extract entities, topics, summaries, and structured JSON outputs by using generative prompting and Foundry Tools | 33, 75, 87 | Partial: generative structured extraction is covered. Extraction with Foundry Tools isn't explicit. |
| Configure detection of sentiment, tone, safety issues, and sensitive content | 76, 77, 86 | Partial: sentiment, PII, and safety classification are covered. Tone appears only in an explanation. |
| Build solutions that translate text by using Azure Translator in Foundry Tools or LLM-powered translation flows | 78, 79 | Partial: Translator and custom terminology are covered. LLM-powered translation flows aren't explicit. |
| Customize language model outputs for domain tasks, such as compliance summarization and domain extraction | 79, 80 | Partial: domain terminology and compliance summary schema are covered. |
| Implement workflows to convert speech to text and text to speech for agentic interactions | 81, 82 | Partial: speech to text and text to speech are covered. |
| Integrate speech as an agent modality, including custom speech models | 82, 83 | Partial: spoken agent responses and custom speech are covered. |
| Enable multimodal reasoning from audio inputs | 84 | Partial: audio-capable multimodal models are covered. |
| Translate speech into other languages by using language models and Foundry Tools | 85 | Partial: speech translation is covered. A language-model-based approach isn't explicit. |
| **Implement information extraction solutions (10–15%)** | | |
| Ingest and index content, such as documents, images, audio, and video | 5, 88 | Partial: multimodal ingestion and incremental indexing are covered. |
| Configure semantic search, hybrid search, and vector search for grounding | 4, 60, 89, 90 | Partial: hybrid search, semantic ranker, and embedding consistency are covered. |
| Implement enrichment by using custom or built-in skills for text, images, and layout | 92, 93 | Partial: built-in and custom Web API skills are covered. Image and layout skills aren't explicit. |
| Configure RAG ingestion flow, including documents and using OCR | 91, 94 | Partial: OCR during ingestion and preprocessing are covered. |
| Connect retrieval pipelines directly to workflows and agent tools | 40, 95 | Partial: retrieval as agent knowledge and retrieval tools is covered. |
| Extract information by using multimodal pipelines that combine OCR, layout analysis, and field extraction | 96, 97 | Partial: OCR plus layout and schema-based fields are covered. |
| Produce clean, grounded representations to use with agents and RAG by using Content Understanding | 98, 100 | Partial: structured representations and source grounding are covered. |
| Implement analyzers for generating structured or markdown outputs for downstream reasoning by using Content Understanding | 98, 99 | Partial: structured and Markdown analyzer outputs are covered. |

## Remaining coverage gaps

These gaps are still open:

- No card tests classifying unsafe or disallowed visual content, or enforcing
  visual policy rules: watermarks, prohibited symbols, brand usage, and
  inappropriate-content detection. Card 74 covers only indirect prompt
  injection in image text. *(Open since 2026-11-08.)*
- Plan and manage: no card tests drift or safety-event monitoring, explanation
  tooling, or overall Azure infrastructure design. Role policies appear only
  alongside managed identity in card 17. *(Open since 2026-11-08.)*
- Computer vision: no card tests image generation from reference media,
  multiple-image captions, prompt-driven image edits, or choosing platform
  generation and editing controls. *(Open since 2026-11-08.)*
- These objectives are only partly covered: code models, chain-of-thought
  evaluations, safety signals in observability, tone detection, LLM-powered
  translation flows, agent roles and goals, connectors, and image or layout
  enrichment skills.

These gaps are in the deck, not changes in the guide. The 2026-12-29 deck
version only rebalanced answer options (issue `#62`) and added no cards, so
none of these gaps are closed.

## Evidence limitations

- Coverage was computed from the 2026-08-29 CSV, based on the republishing
  request. The 2026-12-29 CSV was not in the reviewed checkout, so unchanged
  prompts, tags, row order, and correct answers were not independently checked.
- Microsoft publishes no historical diff or change log for this guide. Matching
  Internet Archive captures cannot rule out edits between capture dates.

## Sources

- Official guide and current skill text:
  https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103
- Archived page states: the Internet Archive captures listed above.
- Prior review: `.copilot-tracking/reviews/2026-11-08/ai-103-study-guide-review.md`.
- Deck: `flashcards/ai103_flashcards_2026-12-29.csv`. Coverage was computed
  from `flashcards/ai103_flashcards_2026-08-29.csv`.
- Official date evidence: `catalog/study-guide-dates.json`, AI-103 entry.
- The review date is the date the review was actually done, **2026-12-29**. The
  app record is current only while its guide URL, guide revision, and deck
  version match the live sources exactly.
