import type { ReactNode } from 'react'
import '@/components/shared/text/TextContent/TextContent.css'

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
        return part
      })}
    </>
  )
}

interface TextContentProps {
  content: string
  className?: string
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
  return <div className="text-content">{children}</div>
}
