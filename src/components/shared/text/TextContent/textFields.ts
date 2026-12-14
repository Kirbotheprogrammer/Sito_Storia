export type TextFields = Readonly<Record<string, string>>

export function parseTextFields(source: string): TextFields {
  const fields: Record<string, string> = {}
  let currentKey: string | undefined
  let currentLines: string[] = []

  const saveField = () => {
    if (!currentKey) return

    const value = currentLines.join('\n').trim()
    if (!value) {
      throw new Error(`Il campo [${currentKey}] non può essere vuoto.`)
    }

    fields[currentKey] = value
  }

  for (const line of source.replace(/\r\n?/g, '\n').split('\n')) {
    const heading = /^\[([a-z][a-z0-9.-]*)\]$/i.exec(line.trim())

    if (heading) {
      saveField()
      currentKey = heading[1]
      if (Object.prototype.hasOwnProperty.call(fields, currentKey)) {
        throw new Error(`Il campo [${currentKey}] è definito più di una volta.`)
      }
      currentLines = []
      continue
    }

    if (!currentKey && line.trim()) {
      throw new Error('Il testo deve iniziare con un campo nel formato [nome.campo].')
    }

    if (currentKey) currentLines.push(line)
  }

  saveField()
  return fields
}

export function getTextField(fields: TextFields, key: string): string {
  const value = fields[key]
  if (!value?.trim()) {
    throw new Error(`Manca il campo di testo [${key}].`)
  }
  return value
}
