# Card format and quality rules

Every card is one CSV record with the header `Front,Back,Extra,Tags`.

## Fields

**Front**: a clear, scenario-based question that tests a single concept, followed by three options.

- Include the relevant constraints, requirements and context, and mirror real exam questions.
- Format: question text, then `<br><br>`, then three options separated by `<br>`.
- Each option starts with exactly `A) `, `B) ` or `C) `: an uppercase letter, a closing parenthesis and a space. Never use `>`, `.`, `:` or `-`. Example: `A) Azure Firewall<br>B) Network Security Group<br>C) Application Gateway`. The build rejects the whole deck if any option fails the pattern `/^([A-C])\)\s*(.+)$/`.

**Back**: a precise, technically accurate answer.

- Start with the correct letter and the option text exactly as written in Front, for example `B) Network Security Group`. Never paraphrase it or add words before the first `<br>`: the validator checks that the text before the first `<br>` is exactly the option text.
- After `<br>`, add a brief justification of why it is correct.
- End with a reference to the official vendor documentation (Microsoft Learn for Azure exams, GitHub Docs for GitHub exams) in this format: `<br><br>Reference: <a href=""URL"">Link text</a>`.

**Extra**: always present, and it must go beyond restating the answer. Use it to:

- compare alternatives ("X is for Y, while Z is for W")
- explain why each wrong answer fails ("Option A lacks …")
- give architectural insight or a decision framework
- include memory aids, key differentiators, related concepts or common pitfalls

**Tags**: `{Exam} {Domain} {Topic}`, space-separated, no special characters, for example `AZ-305 IdentityGovernance Authentication`. The first tag is the display exam code (`AZ-305`). Domains and topics use names from the official topic map, not invented categories.

## CSV formatting

- Keep each record on a single line. The build parser is line-based, so use `<br>` for every line break and never put a raw newline inside a field.
- Wrap every field that contains commas, quotes or `<br>` in double quotes. Escape a quote inside a field as `""`.
- Use `<br><br>` between the question and the options, and before the reference link.

## Question types

Mix these types and vary the phrasing. Avoid repeating the same structure:

1. **Scenario-based design**: "A company needs X with requirements Y and Z. Which solution?"
2. **Feature comparison**: "Compare services A, B and C for use case X."
3. **Troubleshooting**: "An application shows problem X. What is the cause or fix?"
4. **Best practice**: "Which approach follows the vendor's recommended guidance (for example, the Azure Well-Architected Framework) for scenario X?"
5. **Constraint optimization**: "Minimize cost, maximize performance or ensure compliance while meeting requirements X, Y and Z."

## Distractors (wrong answers)

Wrong options must be:

- **Plausible**: real services or features from the exam's product area that seem relevant.
- **Clearly incorrect**: they fail a stated requirement once you reason it through.
- **Educational**: they reinforce when not to use a service.

Avoid non-existent services, absurd configurations, options that could also be correct under some interpretation, and generic options that show no understanding.

## Answer balance (anti-tell)

Test-takers must not be able to find the correct answer from its length, position or phrasing.

- **Comparable length**: keep all three options within roughly 15% of each other. The correct option must never exceed 1.6× the median option length.
- **Not systematically longest**: across the deck, the correct option is the longest on no more than 40% of cards (chance is about 33%). Make a distractor the longest on many cards.
- **No hedging tell**: don't reserve qualifiers ("typically", "where supported") for the correct answer. Distractors should be specific and confident, not short absolutes like "Never…" or "Always…".
- **Balanced position**: spread the correct letter about one third each across A, B and C (each between 25% and 42%), with no guessable pattern.

`node tools/validate-flashcard-quality.mjs` enforces the length and position rules. The deck-wide shares apply from 30 cards.

## Self-review checklist

Check every card before validating, and rewrite any card that fails:

- [ ] Technically correct per the official vendor documentation
- [ ] Only one answer can be defended given the stated constraints
- [ ] The scenario includes relevant constraints (performance, cost, compliance and so on)
- [ ] Both distractors are plausible but clearly wrong
- [ ] Options are length-balanced; the correct option is not the longest unless that is unavoidable
- [ ] Extra adds insight or a comparison, not a restatement
- [ ] Labels are exactly `A)`, `B)` and `C)` in Front and Back, and the Back repeats the option text exactly
- [ ] Tags match the content and the official topic map
- [ ] No duplicate concepts or near-identical question patterns

## Coverage checklist (before delivery)

- [ ] The topic map includes every domain from the official study guide
- [ ] The card distribution follows the official weights (or the skill-count fallback)
- [ ] Every domain has at least one card
- [ ] No card tests a topic outside the official scope, unless the user asked for a focused subset
