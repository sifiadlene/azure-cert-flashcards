/**
 * Detects technical literals (SQL keywords, function, permission, type and tool names)
 * that must stay verbatim in translated decks, and protects them from Azure Translator.
 *
 * Detection is deliberately narrow so ordinary prose is never frozen:
 * - runs of all-caps tokens of 3+ characters (READ UNCOMMITTED, WITH CHECK OPTION, VECTORPROPERTY)
 * - identifiers containing an underscore (sp_invoke_external_rest_endpoint, VECTOR_DISTANCE)
 * - mixed-case identifiers with an inner capital (DeployReport, SqlPackage)
 * - an explicit list of lowercase type names that look like prose to a translator
 * Lowercase literals that are also English words (inserted, deleted, Publish) are left to bilingual review.
 */

const CAPS_TOKEN = String.raw`[A-Z][A-Z0-9_]{2,}`
const LOWERCASE_TYPES = [
  'varbinary', 'nvarchar', 'varchar', 'datetime2', 'datetimeoffset', 'uniqueidentifier', 'bigint',
  'smallint', 'tinyint', 'nchar', 'ntext',
]

const LITERAL_PATTERN = new RegExp(
  [
    String.raw`\b${CAPS_TOKEN}(?: ${CAPS_TOKEN})*\b`,
    String.raw`\b[A-Za-z][A-Za-z0-9]*(?:_[A-Za-z0-9]+)+\b`,
    String.raw`\b[A-Za-z][a-z0-9]+[A-Z][A-Za-z0-9]*\b`,
    String.raw`\b(?:${LOWERCASE_TYPES.join('|')})\b`,
  ].join('|'),
  'g',
)

const PROTECT_OPEN = '<span class="notranslate">'
const PROTECT_CLOSE = '</span>'

/** Applies `transform` to text outside HTML tags only, so attributes and URLs are untouched. */
function mapTextNodes(html, transform) {
  return html
    .split(/(<[^>]*>)/)
    .map((part) => (part.startsWith('<') ? part : transform(part)))
    .join('')
}

function stripTags(html) {
  return html.replace(/<[^>]*>/g, ' ')
}

/** Returns the distinct literals found in the visible text of `html`. */
export function findLiterals(html) {
  const literals = new Set()
  for (const match of stripTags(html ?? '').matchAll(LITERAL_PATTERN)) {
    literals.add(match[0].trim())
  }
  return [...literals]
}

/**
 * Returns literal tokens present in `source` but absent from `translated` (case-sensitive, whole token).
 * Runs are checked token by token so legitimate French word order (API REST) is accepted.
 */
export function missingLiterals(source, translated) {
  const visible = stripTags(translated ?? '')
  const tokens = new Set(findLiterals(source).flatMap((literal) => literal.split(' ')))
  return [...tokens].filter((literal) => {
    const escaped = literal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return !new RegExp(`(?<![A-Za-z0-9_])${escaped}(?![A-Za-z0-9_])`).test(visible)
  })
}

export function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export function unescapeHtml(text) {
  return text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
}

/** Wraps literals in a span Azure Translator leaves untranslated. */
export function protectLiterals(html) {
  return mapTextNodes(html, (text) => text.replace(LITERAL_PATTERN, (literal) => `${PROTECT_OPEN}${literal}${PROTECT_CLOSE}`))
}

/** Removes the protection spans added by `protectLiterals`. */
export function restoreLiterals(html) {
  return html.replace(/<span class="notranslate">([\s\S]*?)<\/span>/g, '$1')
}

/**
 * Compares a translated deck with its English source field by field.
 * Returns readable issues for lost literals and for a correctLabel that differs from its keyed option.
 */
export function checkTranslatedDeck(englishDeck, translatedDeck) {
  const issues = []
  englishDeck.questions.forEach((english, index) => {
    const translated = translatedDeck.questions[index]
    const label = `${english.id}`
    if (!translated) {
      issues.push(`${label}: missing translated question`)
      return
    }
    const fields = [
      ['promptHtml', english.promptHtml, translated.promptHtml],
      ['rationaleHtml', english.rationaleHtml, translated.rationaleHtml],
      ['extraHtml', english.extraHtml, translated.extraHtml],
      ['correctLabel', english.correctLabel, translated.correctLabel],
      ...english.options.map((option, optionIndex) => [
        `option ${option.key}`,
        option.label,
        translated.options?.[optionIndex]?.label,
      ]),
    ]
    for (const [field, source, target] of fields) {
      const missing = missingLiterals(source, target)
      if (missing.length > 0) {
        issues.push(`${label} ${field}: missing ${missing.join(', ')}`)
      }
    }
    const correctOption = translated.options?.find(({ key }) => key === translated.correctOption)
    if (correctOption?.label !== translated.correctLabel) {
      issues.push(`${label} correctLabel: does not match option ${translated.correctOption}`)
    }
  })
  return issues
}
