import { describe, expect, it } from 'vitest'
import {
  summarizeChallengePools,
  validateDeckParity,
} from './validateFlashcardData.mjs'

function createDeck() {
  const questions = Array.from({ length: 20 }, (_, index) => ({
    id: `exam-2026-08-28-${index + 1}`,
    examSlug: 'exam',
    domain: index < 7 ? 'SmallDomain' : 'LargeDomain',
    topic: index < 7 ? 'SmallTopic' : 'LargeTopic',
    tags: ['EXAM', index < 7 ? 'SmallDomain' : 'LargeDomain'],
    options: [
      { key: 'A', label: 'Answer A' },
      { key: 'B', label: 'Answer B' },
      { key: 'C', label: 'Answer C' },
    ],
    correctOption: 'A',
    correctLabel: 'Answer A',
  }))

  return {
    exam: {
      slug: 'exam',
      code: 'EXAM-100',
      sourceFile: 'exam_flashcards_2026-08-28.csv',
      deckVersion: '2026-08-28',
      updatedOn: '2026-08-28',
      questionCount: questions.length,
      domains: ['SmallDomain', 'LargeDomain'],
      topics: ['SmallTopic', 'LargeTopic'],
    },
    questions,
  }
}

describe('generated deck parity', () => {
  it('accepts translated text changes when canonical structure is unchanged', () => {
    const english = createDeck()
    const french = structuredClone(english)
    french.questions[0].promptHtml = 'Texte traduit'

    expect(validateDeckParity(english, french, 'exam')).toEqual([])
  })

  it.each([
    ['ID', (deck: ReturnType<typeof createDeck>) => { deck.questions[0].id = 'different' }],
    ['option keys', (deck: ReturnType<typeof createDeck>) => { deck.questions[0].options.reverse() }],
    ['correct option', (deck: ReturnType<typeof createDeck>) => { deck.questions[0].correctOption = 'B' }],
    ['domain', (deck: ReturnType<typeof createDeck>) => { deck.questions[0].domain = 'Other' }],
    ['topic', (deck: ReturnType<typeof createDeck>) => { deck.questions[0].topic = 'Other' }],
    ['tags', (deck: ReturnType<typeof createDeck>) => { deck.questions[0].tags = ['OTHER'] }],
    ['exam slug', (deck: ReturnType<typeof createDeck>) => { deck.exam.slug = 'other' }],
    ['exam code', (deck: ReturnType<typeof createDeck>) => { deck.exam.code = 'OTHER-100' }],
    ['source file', (deck: ReturnType<typeof createDeck>) => { deck.exam.sourceFile = 'other.csv' }],
    ['deck version', (deck: ReturnType<typeof createDeck>) => { deck.exam.deckVersion = '2026-08-29' }],
    ['updated date', (deck: ReturnType<typeof createDeck>) => { deck.exam.updatedOn = '2026-08-29' }],
    ['question count', (deck: ReturnType<typeof createDeck>) => { deck.exam.questionCount = 19 }],
    ['domains', (deck: ReturnType<typeof createDeck>) => { deck.exam.domains.reverse() }],
    ['topics', (deck: ReturnType<typeof createDeck>) => { deck.exam.topics.reverse() }],
  ])('rejects mismatched %s', (_label, mutate) => {
    const english = createDeck()
    const french = structuredClone(english)
    mutate(french)

    expect(validateDeckParity(english, french, 'exam')).not.toEqual([])
  })
})

describe('DP-300 answer text', () => {
  it.each([
    ['English', (deck: ReturnType<typeof createDeck>) => { deck.questions[0].correctLabel = 'Wrong answer' }],
    ['French', (deck: ReturnType<typeof createDeck>) => { deck.questions[0].options[0].label = 'Wrong answer' }],
  ])('rejects a mismatched %s correct answer label', (_label, mutate) => {
    const english = createDeck()
    const french = structuredClone(english)
    mutate(_label === 'English' ? english : french)

    expect(validateDeckParity(english, french, 'dp300')).not.toEqual([])
  })

  const englishOptions = [
    { key: 'A', label: 'SQL Server on an Azure virtual machine, which gives the team control of the guest operating system' },
    { key: 'B', label: 'Azure SQL Database, a fully managed database service for cloud-native applications' },
    { key: 'C', label: 'Azure SQL Managed Instance, which provides near-full SQL Server compatibility with instance-level features' },
  ]
  const frenchOptions = [
    { key: 'A', label: 'SQL Server sur une machine virtuelle Azure, qui donne à l’équipe le contrôle du système d’exploitation invité' },
    { key: 'B', label: 'Azure SQL Database, un service de base de données entièrement géré pour les applications cloud natives' },
    { key: 'C', label: 'Azure SQL Managed Instance, qui offre une large compatibilité avec SQL Server et des fonctions au niveau instance' },
  ]

  function createTranslatedPair(frenchOrder: number[]) {
    const english = createDeck()
    english.questions[0].options = englishOptions
    english.questions[0].correctOption = 'B'
    english.questions[0].correctLabel = englishOptions[1].label
    const french = structuredClone(english)
    french.questions[0].options = frenchOrder.map((index, position) => ({ key: englishOptions[position].key, label: frenchOptions[index].label }))
    french.questions[0].correctLabel = french.questions[0].options[1].label
    return { english, french }
  }

  it('rejects French options reordered away from the English answer key', () => {
    const { english, french } = createTranslatedPair([1, 0, 2])

    expect(validateDeckParity(english, french, 'dp300')).toEqual([
      expect.stringContaining('French options appear to translate English options B,A,C'),
    ])
  })

  it('accepts French options kept in English order', () => {
    const { english, french } = createTranslatedPair([0, 1, 2])

    expect(validateDeckParity(english, french, 'dp300')).toEqual([])
  })
})

describe('challenge pool support', () => {
  it('reports only supported counts without rejecting small domains', () => {
    expect(summarizeChallengePools(createDeck())).toEqual([
      { scope: 'all', availableQuestionCount: 20, supportedCounts: [5, 10, 20] },
      { scope: 'LargeDomain', availableQuestionCount: 13, supportedCounts: [5, 10] },
      { scope: 'SmallDomain', availableQuestionCount: 7, supportedCounts: [5] },
    ])
  })
})
