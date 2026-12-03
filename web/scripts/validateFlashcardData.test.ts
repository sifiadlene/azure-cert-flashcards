import { describe, expect, it } from 'vitest'
import {
  findTranslationOrderWarnings,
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
  function createDp300Deck() {
    const deck = createDeck()
    deck.questions.forEach((question, index) => {
      question.correctOption = ['A', 'B', 'C'][index % 3]
      question.options = question.options.map(({ key }) => ({
        key,
        label: key === question.correctOption ? `Answer ${key}` : `Other answer ${key}`,
      }))
      question.correctLabel = `Answer ${question.correctOption}`
    })
    return deck
  }

  it('accepts a balanced deck', () => {
    const english = createDp300Deck()

    expect(validateDeckParity(english, structuredClone(english), 'dp300')).toEqual([])
  })

  it.each([
    ['English', (deck: ReturnType<typeof createDeck>) => { deck.questions[0].correctLabel = 'Wrong answer' }],
    ['French', (deck: ReturnType<typeof createDeck>) => { deck.questions[0].options[0].label = 'Wrong answer' }],
  ])('rejects a mismatched %s correct answer label', (_label, mutate) => {
    const english = createDp300Deck()
    const french = structuredClone(english)
    mutate(_label === 'English' ? english : french)

    expect(validateDeckParity(english, french, 'dp300')).not.toEqual([])
  })

  it('rejects a French deck where the correct option is usually longest', () => {
    const english = createDp300Deck()
    const french = structuredClone(english)
    french.questions.forEach((question) => {
      question.options.forEach((option) => {
        if (option.key === question.correctOption) {
          option.label = `${option.label} avec beaucoup plus de détails`
        }
      })
      question.correctLabel = question.options.find(({ key }) => key === question.correctOption)!.label
    })

    expect(validateDeckParity(english, french, 'dp300')).toContainEqual(expect.stringContaining('dp300 French: correct option is longest in 20/20'))
  })

  it('rejects one answer position dominating a domain', () => {
    const english = createDp300Deck()
    english.questions.slice(0, 7).forEach((question) => {
      question.correctOption = 'A'
      question.options = question.options.map(({ key }) => ({ key, label: key === 'A' ? 'Answer A' : `Other answer ${key}` }))
      question.correctLabel = 'Answer A'
    })

    expect(validateDeckParity(english, structuredClone(english), 'dp300')).toContainEqual(
      expect.stringContaining('domain SmallDomain: correct answer is A in 7/7 cards'),
    )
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

  function createTranslatedPair(english: typeof englishOptions, french: typeof frenchOptions, frenchOrder: number[]) {
    const englishDeck = createDeck()
    englishDeck.questions[0].options = english
    const frenchDeck = structuredClone(englishDeck)
    frenchDeck.questions[0].options = frenchOrder.map((index, position) => ({ key: english[position].key, label: french[index].label }))
    return { englishDeck, frenchDeck }
  }

  it('warns, without failing parity, when French options look reordered', () => {
    const { englishDeck, frenchDeck } = createTranslatedPair(englishOptions, frenchOptions, [1, 0, 2])

    expect(findTranslationOrderWarnings(englishDeck, frenchDeck, 'dp300')).toEqual([
      expect.stringContaining('may translate English options B,A,C'),
    ])
  })

  it('does not warn for French options kept in English order', () => {
    const { englishDeck, frenchDeck } = createTranslatedPair(englishOptions, frenchOptions, [0, 1, 2])

    expect(findTranslationOrderWarnings(englishDeck, frenchDeck, 'dp300')).toEqual([])
  })

  it('does not fail parity for correctly ordered synonyms that share misleading stems', () => {
    const { englishDeck, frenchDeck } = createTranslatedPair(
      [{ key: 'A', label: 'Take a full backup' }, { key: 'B', label: 'Perform a complete restore' }, { key: 'C', label: 'Enable TDE' }],
      [{ key: 'A', label: 'Effectuer une sauvegarde complète' }, { key: 'B', label: 'Effectuer une restauration' }, { key: 'C', label: 'Activer TDE' }],
      [0, 1, 2],
    )

    expect(validateDeckParity(englishDeck, frenchDeck, 'exam')).toEqual([])
    expect(findTranslationOrderWarnings(englishDeck, frenchDeck, 'dp300')).not.toEqual([])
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
