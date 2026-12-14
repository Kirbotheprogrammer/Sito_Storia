import type { ReactNode } from 'react'
import { TextContent } from '@/components/shared/text/TextContent/TextContent'
import '@/components/shared/layout/SectionHeader/SectionHeader.css'

interface SectionHeaderProps {
  title: string
  eyebrow?: string
  summary?: string | ReactNode
  level?: 1 | 2 | 3
  className?: string
  id?: string
}

function SectionHeader({
  title,
  eyebrow,
  summary,
  level = 2,
  className,
  id,
}: SectionHeaderProps) {
  const heading =
    level === 1 ? (
      <h1 id={id}>{title}</h1>
    ) : level === 2 ? (
      <h2 id={id}>{title}</h2>
    ) : (
      <h3 id={id}>{title}</h3>
    )

  return (
    <header className={['section-header', className].filter(Boolean).join(' ')}>
      {eyebrow && <p className="section-header__eyebrow">{eyebrow}</p>}
      {heading}
      {typeof summary === 'string' ? (
        <TextContent content={summary} className="section-header__summary" />
      ) : (
        summary
      )}
    </header>
  )
}

export default SectionHeader
