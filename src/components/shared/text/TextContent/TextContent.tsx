import { Children, cloneElement, isValidElement, type ReactNode } from 'react'
import '@/components/shared/text/TextContent/TextContent.css'

const importantPhrases = [
  'presunzione di innocenza',
  'presunzione d’innocenza',
  'libertà personale',
  'privazione della libertà',
  'libertà',
  'responsabilità penale',
  'condanna definitiva',
  'inviolabilità della persona',
  'garanzie costituzionali',
  'garanzie processuali',
  'uguaglianza davanti alla legge',
  'uguaglianza giuridica',
  'diritto di difesa',
  'diritto internazionale',
  'dichiarazione universale dei diritti umani',
  'diritti umani',
  'diritti civili e politici',
  'dignità umana',
  'diritto alla vita',
  'diritto fondamentale',
  'pena di morte',
  'pena capitale',
  'condanna capitale',
  'errore giudiziario',
  'persona innocente',
  'condannata ingiustamente',
  'condanna eseguita',
  'deciso di abolirla',
  'mantenerla nelle proprie leggi',
  'ergastolo ostativo',
  'ergastolo',
  'sovraffollamento',
  'proporzionalità',
  'proporzionalità tra reato e pena',
  'rieducazione',
  'funzione rieducativa',
  'pena certa',
  'pena proporzionata',
  'deterrente',
  'contratto sociale',
  'particolarismo giuridico',
  'terzo stato',
  'antico regime',
  'privilegio del foro',
  'privilegio di ceto',
  'tribunali del sovrano',
  'diritti giurisdizionali',
  'tribunali cittadini',
  'clero',
  'sistema inquisitorio',
  'modello inquisitorio',
  'regina delle prove',
  'potere assoluto',
  'immunità locale',
  'luoghi sacri',
  'mezzo istruttorio',
  'testimoni oculari',
  'rigoroso esame',
  'morte sia veramente utile',
  'sovranità',
  'pubblica sicurezza',
  'necessità ed urgenza',
  'provvedimenti provvisori',
  'passo fondamentale',
  'azione internazionale',
  'pene definitive',
  'pubblica, pronta, necessaria',
  'proporzionata a’ delitti',
  'violenza fisica e morale',
  'carcerazione preventiva',
  'custodia cautelare',
  'necessità e urgenza',
  'pene più antiche',
  'reati più gravi',
  'crimini più gravi',
  'giustizia per le vittime',
  'condizioni economiche e sociali',
  'persone più vulnerabili',
  'accesso alla difesa',
  'deterrenza non dimostrata',
  'abolizione completa',
  'abolita completamente',
  'minorenni',
  'circuito penale minorile',
  'pene detentive',
  'case circondariali',
  'case di reclusione',
  'diritto alla speranza',
  'giusto processo',
  'processo regolare',
  'legalità della pena',
  'tortura giudiziaria',
  'supplizio',
  'nonviolenza',
  'prigionieri politici',
  'moratoria universale',
  'esecuzioni',
  'istituti penitenziari',
  'salute mentale',
  'disagio psichico',
  'carenza di personale',
  'autolesionismo',
  'suicidi',
  'standard minimo europeo',
  'tasso di autolesionismo',
  'diritti dei detenuti',
  'abolizione',
  'moratoria',
  'tortura',
  'carcere',
  'detenzione',
  'uguaglianza',
  'Costituzione',
  'Illuminismo',
  'Beccaria',
  'Antigone',
  'Amnesty International',
  'Nessuno tocchi Caino',
  'ONU',
]

interface TextRange {
  start: number
  end: number
}

function isWordCharacter(character: string | undefined) {
  return Boolean(character && /[a-z0-9à-öø-ÿ]/i.test(character))
}

function emphasizeImportantPhrases(text: string): ReactNode[] {
  const normalizedText = text.toLocaleLowerCase()
  const ranges: TextRange[] = []

  for (const phrase of importantPhrases) {
    const normalizedPhrase = phrase.toLocaleLowerCase()
    let start = normalizedText.indexOf(normalizedPhrase)

    while (start !== -1) {
      const end = start + normalizedPhrase.length
      if (!isWordCharacter(text[start - 1]) && !isWordCharacter(text[end])) {
        ranges.push({ start, end })
      }
      start = normalizedText.indexOf(normalizedPhrase, start + 1)
    }
  }

  ranges.sort((left, right) => left.start - right.start || right.end - left.end)

  const selectedRanges: TextRange[] = []
  for (const range of ranges) {
    if (selectedRanges.length === 2) break
    const overlaps = selectedRanges.some(
      (selected) => range.start < selected.end && range.end > selected.start,
    )
    if (!overlaps) selectedRanges.push(range)
  }

  if (selectedRanges.length === 0) return [text]

  selectedRanges.sort((left, right) => left.start - right.start)
  const parts: ReactNode[] = []
  let cursor = 0

  selectedRanges.forEach(({ start, end }, index) => {
    if (start > cursor) parts.push(text.slice(cursor, start))
    parts.push(<strong key={`important-${index}`}>{text.slice(start, end)}</strong>)
    cursor = end
  })
  if (cursor < text.length) parts.push(text.slice(cursor))

  return parts
}

function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\n)/g)

  return (
    <>
      {parts.map((part, index) => {
        if (part === '\n') return <br key={index} />
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={index}>{part.slice(2, -2)}</strong>
        }
        if (part.startsWith('*') && part.endsWith('*')) {
          return <em key={index}>{part.slice(1, -1)}</em>
        }
        return emphasizeImportantPhrases(part)
      })}
    </>
  )
}

function formatRichContent(content: ReactNode): ReactNode {
  if (typeof content === 'string') return <InlineText text={content} />
  if (Array.isArray(content)) return Children.map(content, formatRichContent)
  if (!isValidElement<{ children?: ReactNode }>(content)) return content
  if (content.type === 'strong' || content.type === 'b' || content.type === 'em') return content
  if (!('children' in content.props)) return content
  return cloneElement(content, undefined, formatRichContent(content.props.children))
}

interface TextContentProps {
  content: string
  className?: string
}

interface FormattedTextProps {
  content: ReactNode
}

export function FormattedText({ content }: FormattedTextProps) {
  return (
    <span className="formatted-text">
      {formatRichContent(content)}
    </span>
  )
}

export function TextContent({ content, className }: TextContentProps) {
  const paragraphs = content.trim().split(/\n\s*\n/).filter(Boolean)

  return (
    <div className={['text-content', className].filter(Boolean).join(' ')}>
      {paragraphs.map((paragraph, index) => (
        <p key={index}>
          <InlineText text={paragraph} />
        </p>
      ))}
    </div>
  )
}

export function TextValue({ children }: { children: ReactNode }) {
  return (
    <div className="text-content">
      {formatRichContent(children)}
    </div>
  )
}
