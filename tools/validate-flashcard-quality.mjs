import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { selectLatestDecks, toDisplayCode } from './deck-files.mjs'
import { normalizeLineBreaks, parseBack, parseFront, readCsvRows } from './flashcard-csv.mjs'

export const DECK_RULE_MIN_CARDS = 30
export const MAX_CORRECT_TO_MEDIAN_RATIO = 1.6
export const LETTER_SHARE_MIN = 0.25
export const LETTER_SHARE_MAX = 0.42
export const MAX_CORRECT_LONGEST_SHARE = 0.4

const repositoryDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const defaultFlashcardsDirectory = path.join(repositoryDirectory, 'flashcards')
const defaultExceptionsPath = path.join(repositoryDirectory, 'tools', 'flashcard-quality-exceptions.json')

const median = (values) => [...values].sort((left, right) => left - right)[Math.floor(values.length / 2)]
const normalizeText = (value) => value.replace(/\s+/g, ' ').trim()
const optionLength = (value) => normalizeText(value.replace(/<[^>]+>/g, '')).length

export function checkDeckSource(source, sourceFile) {
  const errors = []
  let rows
  try {
    rows = readCsvRows(source, sourceFile)
  } catch (error) {
    return { errors: [error.message], cards: 0 }
  }

  const slug = path.basename(sourceFile).split('_')[0].toLowerCase()
  const examCode = toDisplayCode(slug)
  const letters = { A: 0, B: 0, C: 0 }
  const fronts = new Set()
  let correctIsLongest = 0
  let cards = 0

  rows.forEach((row, index) => {
    const at = `${sourceFile} row ${index + 2}`
    for (const field of ['Front', 'Back', 'Extra', 'Tags']) {
      if (!row[field]?.trim()) errors.push(`${at}: Empty ${field} field`)
    }

    let options
    let correctOption
    let correctLabel
    try {
      ;({ options } = parseFront(normalizeLineBreaks(row.Front), sourceFile, index + 2))
      ;({ correctOption, correctLabel } = parseBack(normalizeLineBreaks(row.Back), sourceFile, index + 2))
    } catch (error) {
      errors.push(error.message)
      return
    }
    cards += 1

    const frontKey = normalizeText(row.Front)
    if (fronts.has(frontKey)) errors.push(`${at}: Duplicate Front field`)
    fronts.add(frontKey)

    const tags = row.Tags.trim().split(/\s+/)
    if (tags.length < 3 || tags[0].toUpperCase() !== examCode) {
      errors.push(`${at}: Tags must be "${examCode} Domain Topic"`)
    }

    const correct = options.find((option) => option.key === correctOption)
    if (!correct || normalizeText(correctLabel) !== normalizeText(correct.label)) {
      errors.push(`${at}: Back answer does not exactly match option ${correctOption}) in Front; put any justification after <br>`)
      return
    }

    letters[correctOption] += 1
    const lengths = options.map((option) => optionLength(option.label))
    const correctLength = optionLength(correct.label)
    if (correctLength > MAX_CORRECT_TO_MEDIAN_RATIO * median(lengths)) {
      errors.push(`${at}: Correct option is more than ${MAX_CORRECT_TO_MEDIAN_RATIO}x the median option length`)
    }
    if (correctLength === Math.max(...lengths) && correctLength > Math.min(...lengths)) {
      correctIsLongest += 1
    }
  })

  if (cards >= DECK_RULE_MIN_CARDS) {
    for (const [letter, count] of Object.entries(letters)) {
      const share = count / cards
      if (share < LETTER_SHARE_MIN || share > LETTER_SHARE_MAX) {
        errors.push(`${sourceFile}: Correct answer is ${letter} on ${count}/${cards} cards (allowed ${LETTER_SHARE_MIN * 100}-${LETTER_SHARE_MAX * 100}%)`)
      }
    }
    if (correctIsLongest / cards > MAX_CORRECT_LONGEST_SHARE) {
      errors.push(`${sourceFile}: Correct answer is the longest option on ${correctIsLongest}/${cards} cards (max ${MAX_CORRECT_LONGEST_SHARE * 100}%)`)
    }
  }

  return { errors, cards }
}

export function readExceptions(exceptionsPath = defaultExceptionsPath) {
  if (!existsSync(exceptionsPath)) return new Set()
  const parsed = JSON.parse(readFileSync(exceptionsPath, 'utf8'))
  if (!Array.isArray(parsed.files) || !parsed.files.every((file) => typeof file === 'string')) {
    throw new Error(`${exceptionsPath}: "files" must be an array of CSV file names`)
  }
  return new Set(parsed.files)
}

export function validateFlashcardQuality({
  files,
  flashcardsDirectory = defaultFlashcardsDirectory,
  exceptionsPath = defaultExceptionsPath,
  baselineExceptionsPath,
} = {}) {
  const exceptions = readExceptions(exceptionsPath)
  const latest = selectLatestDecks(readdirSync(flashcardsDirectory)).map((deck) => deck.filename)
  const targets = files?.length ? files : latest.map((name) => path.join(flashcardsDirectory, name))
  const errors = []
  const skipped = []
  const checked = []

  if (baselineExceptionsPath) {
    const baseline = readExceptions(baselineExceptionsPath)
    for (const name of exceptions) {
      if (!baseline.has(name)) {
        errors.push(`${name}: New exceptions are not allowed; fix the deck so it passes every check`)
      }
    }
  }

  if (!files?.length) {
    for (const name of exceptions) {
      if (!latest.includes(name)) {
        errors.push(`${name}: Listed in exceptions but is not the latest deck for its exam; remove it from the exceptions list`)
      }
    }
  }

  for (const target of targets) {
    const name = path.basename(target)
    const result = checkDeckSource(readFileSync(target, 'utf8'), name)
    if (exceptions.has(name)) {
      if (result.errors.length === 0) errors.push(`${name}: Now passes all checks; remove it from the exceptions list`)
      else skipped.push(name)
      continue
    }
    checked.push(name)
    errors.push(...result.errors)
  }

  return { errors, checked, skipped }
}

function parseArguments(argv) {
  const files = []
  let baselineExceptionsPath
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === '--file' && argv[index + 1]) files.push(path.resolve(argv[++index]))
    else if (argv[index] === '--baseline-exceptions' && argv[index + 1]) baselineExceptionsPath = path.resolve(argv[++index])
    else throw new Error('Usage: node tools/validate-flashcard-quality.mjs [--file <csv>]... [--baseline-exceptions <json>]')
  }
  return { files, baselineExceptionsPath }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const { errors, checked, skipped } = validateFlashcardQuality(parseArguments(process.argv.slice(2)))
    for (const error of errors) console.error(error)
    console.log(`Checked ${checked.length} deck(s); skipped ${skipped.length} listed exception(s); ${errors.length} error(s).`)
    process.exitCode = errors.length ? 1 : 0
  } catch (error) {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  }
}
