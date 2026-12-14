import type { ReactNode } from 'react'
import { TextContent } from '@/components/shared/text/TextContent/TextContent'
import SectionHeader from '@/components/shared/layout/SectionHeader/SectionHeader'
import '@/components/shared/layout/ContentSection/SectionBlock.css'

interface FirstPartDivProps {
  children?: ReactNode
  Title?: string
  Description?: string
  headingLevel?: 1 | 2
}

function FirstPartDiv({
  children,
  Title,
  Description,
  headingLevel = 2,
}: FirstPartDivProps) {
  return (
    <section className="content-section">
      {Title && <SectionHeader title={Title} level={headingLevel} />}
      {Description && <TextContent content={Description} />}
      {typeof children === 'string' ? (
        <TextContent content={children} />
      ) : (
        children
      )}
    </section>
  )
}

export default FirstPartDiv