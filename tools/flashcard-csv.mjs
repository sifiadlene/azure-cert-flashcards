export const CSV_HEADER = 'Front,Back,Extra,Tags'

export function normalizeLineBreaks(value) {
  return value.replace(/\r\n/g, '\n').trim()
}

export function splitCsvLine(line, sourceFile, rowNumber) {
  const fields = []
  let currentField = ''
  let inQuotes = false

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index]
    const nextCharacter = line[index + 1]

    if (character === '"') {
      if (!inQuotes && currentField.length === 0) {
        inQuotes = true
        continue
      }

      if (inQuotes && nextCharacter === '"') {
        currentField += '"'
        index += 1
        continue
      }

      if (inQuotes && (nextCharacter === ',' || nextCharacter === undefined)) {
        inQuotes = false
        continue
      }

      currentField += character
      continue
    }

    if (character === ',' && !inQuotes) {
      fields.push(currentField)
      currentField = ''
      continue
    }

    currentField += character
  }

  fields.push(currentField)

  if (inQuotes) {
    throw new Error(`${sourceFile} row ${rowNumber}: Unterminated quoted field`)
  }

  if (fields.length !== 4) {
    throw new Error(`${sourceFile} row ${rowNumber}: Expected 4 columns, found ${fields.length}`)
  }

  return {
    Front: fields[0],
    Back: fields[1],
    Extra: fields[2],
    Tags: fields[3],
  }
}

export function parseFront(front, sourceFile, rowNumber) {
  const marker = '<br><br>'
  const markerIndex = front.indexOf(marker)

  if (markerIndex === -1) {
    throw new Error(`${sourceFile} row ${rowNumber}: Front field is missing the question/options separator`)
  }

  const promptHtml = front.slice(0, markerIndex).trim()
  const rawOptions = front
    .slice(markerIndex + marker.length)
    .split('<br>')
    .map((option) => option.trim())
    .filter(Boolean)

  if (rawOptions.length !== 3) {
    throw new Error(`${sourceFile} row ${rowNumber}: Expected 3 answer options, found ${rawOptions.length}`)
  }

  const options = rawOptions.map((option) => {
    const match = option.match(/^([A-C])\)\s*(.+)$/s)

    if (!match) {
      throw new Error(`${sourceFile} row ${rowNumber}: Option is not in A/B/C format`)
    }

    return {
      key: match[1],
      label: match[2].trim(),
    }
  })

  if (options.map((option) => option.key).join('') !== 'ABC') {
    throw new Error(`${sourceFile} row ${rowNumber}: Options must be labeled A), B) and C) in order`)
  }

  return {
    promptHtml,
    options,
  }
}

export function parseBack(back, sourceFile, rowNumber) {
  const match = back.match(/^([A-C])\)\s*(.+?)(?:<br\s*\/?>|$)([\s\S]*)$/i)

  if (!match) {
    throw new Error(`${sourceFile} row ${rowNumber}: Back field must start with A), B), or C)`)
  }

  const rationaleHtml = normalizeLineBreaks(match[3] ?? '')
    .replace(/^(<br\s*\/?>)+/i, '')
    .trim()

  return {
    correctOption: match[1].toUpperCase(),
    correctLabel: match[2].trim(),
    rationaleHtml,
  }
}

export function readCsvRows(source, sourceFile) {
  const lines = source
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)

  if (lines[0] !== CSV_HEADER) {
    throw new Error(`${sourceFile}: Unexpected CSV header`)
  }

  return lines.slice(1).map((line, index) => splitCsvLine(line, sourceFile, index + 2))
}
