import { createHash } from 'node:crypto'
import { copyFile, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { selectLatestDecks, toDisplayCode } from '../../tools/deck-files.mjs'
import { normalizeLineBreaks, parseBack, parseFront, readCsvRows } from '../../tools/flashcard-csv.mjs'
import {
  buildSupportedExamCodes,
  readJson,
  serializeJson,
  validateCatalog,
} from '../../tools/exam-catalog.mjs'

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url))
const webDirectory = path.resolve(scriptDirectory, '..')
const repositoryDirectory = path.resolve(webDirectory, '..')
const flashcardsDirectory = path.join(repositoryDirectory, 'flashcards')
const catalogDirectory = path.join(repositoryDirectory, 'catalog')
const examCatalogPath = path.join(catalogDirectory, 'microsoft-learn-practice-assessments.json')
const supportedExamCodesPath = path.join(catalogDirectory, 'supported-exam-codes.json')
const studyGuideReviewsPath = path.join(catalogDirectory, 'study-guide-reviews.json')
const outputDirectory = path.join(webDirectory, 'public', 'data')
const deckOutputDirectory = path.join(outputDirectory, 'decks')

const titleMap = {
  ai102: 'Microsoft Azure AI Engineer Associate',
  ai200: 'Azure AI Cloud Developer Associate',
  ai900: 'Microsoft Azure AI Fundamentals',
  az104: 'Microsoft Azure Administrator',
  az204: 'Developing Solutions for Microsoft Azure',
  az305: 'Designing Microsoft Azure Infrastructure Solutions',
  az500: 'Microsoft Azure Security Technologies',
  dp300: 'Administering Microsoft Azure SQL Solutions',
  dp700: 'Implementing Data Engineering Solutions Using Microsoft Fabric',
  dp800: 'SQL AI Developer Associate',
  dp900: 'Microsoft Azure Data Fundamentals',
  gh300: 'GitHub Copilot',
  gh900: 'GitHub Foundations',
}

function parseTags(tags) {
  const tagParts = tags.split(/\s+/).filter(Boolean)
  const domain = tagParts[1] ?? 'General'
  const topic = tagParts.length > 2 ? tagParts.slice(2).join(' ') : domain

  return {
    tags: tagParts,
    domain,
    topic,
  }
}

function buildQuestionId(slug, front, back) {
  const hash = createHash('sha1')
    .update(`${slug}:${front}:${back}`)
    .digest('hex')
    .slice(0, 12)

  return `${slug}-${hash}`
}

async function buildFlashcardData() {
  const latestDecks = selectLatestDecks(await readdir(flashcardsDirectory))

  await mkdir(deckOutputDirectory, { recursive: true })

  // Keep translated decks (e.g. *-fr.json) intact; only clear generated EN decks.
  const existingDeckFiles = await readdir(deckOutputDirectory)
  await Promise.all(
    existingDeckFiles
      .filter((name) => /^[a-z0-9]+\.json$/i.test(name) && !/-[a-z]{2}\.json$/i.test(name))
      .map((name) => rm(path.join(deckOutputDirectory, name), { force: true })),
  )

  const manifest = {
    generatedAt: new Date().toISOString(),
    exams: [],
  }

  for (const selectedDeck of latestDecks) {
    const sourcePath = path.join(flashcardsDirectory, selectedDeck.filename)
    const source = await readFile(sourcePath, 'utf8')
    const rows = readCsvRows(source, selectedDeck.filename)

    const questions = []
    const domains = new Set()
    const topics = new Set()
    const duplicateIds = new Set()

    rows.forEach((row, index) => {
      if (!row.Front || !row.Back || !row.Extra || !row.Tags) {
        throw new Error(`${selectedDeck.filename} row ${index + 2}: Missing one of Front, Back, Extra, or Tags`)
      }

      const { promptHtml, options } = parseFront(normalizeLineBreaks(row.Front), selectedDeck.filename, index + 2)
      const { correctOption, correctLabel, rationaleHtml } = parseBack(
        normalizeLineBreaks(row.Back),
        selectedDeck.filename,
        index + 2,
      )
      const { tags, domain, topic } = parseTags(normalizeLineBreaks(row.Tags))
      const extraHtml = normalizeLineBreaks(row.Extra)
      const questionId = buildQuestionId(selectedDeck.slug, row.Front, row.Back)

      if (duplicateIds.has(questionId)) {
        throw new Error(`${selectedDeck.filename} row ${index + 2}: Duplicate question detected`)
      }

      duplicateIds.add(questionId)
      domains.add(domain)
      topics.add(topic)

      questions.push({
        id: selectedDeck.slug === 'gh300'
          ? `${selectedDeck.slug}-${selectedDeck.date}-${String(index + 1).padStart(3, '0')}`
          : questionId,
        examSlug: selectedDeck.slug,
        domain,
        topic,
        tags,
        promptHtml,
        options,
        correctOption,
        correctLabel,
        rationaleHtml,
        extraHtml,
      })
    })

    const exam = {
      slug: selectedDeck.slug,
      code: toDisplayCode(selectedDeck.slug),
      title: titleMap[selectedDeck.slug] ?? toDisplayCode(selectedDeck.slug),
      sourceFile: selectedDeck.filename,
      deckVersion: selectedDeck.date,
      updatedOn: selectedDeck.date,
      questionCount: questions.length,
      domains: [...domains].sort(),
      topics: [...topics].sort(),
    }

    manifest.exams.push(exam)

    await writeFile(
      path.join(deckOutputDirectory, `${selectedDeck.slug}.json`),
      JSON.stringify({ exam, questions }, null, 2),
    )
  }

  const supportedExamCodes = buildSupportedExamCodes(manifest)
  validateCatalog(await readJson(examCatalogPath))

  await Promise.all([
    writeFile(path.join(outputDirectory, 'exams.json'), serializeJson(manifest)),
    writeFile(supportedExamCodesPath, serializeJson(supportedExamCodes)),
  ])
  await Promise.all([
    copyFile(examCatalogPath, path.join(outputDirectory, path.basename(examCatalogPath))),
    copyFile(supportedExamCodesPath, path.join(outputDirectory, path.basename(supportedExamCodesPath))),
    copyFile(studyGuideReviewsPath, path.join(outputDirectory, path.basename(studyGuideReviewsPath))),
  ])
}

buildFlashcardData().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})