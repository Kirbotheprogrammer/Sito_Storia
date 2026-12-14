import type { ReactNode } from 'react'
import './ArticleSection.css'

interface spanArticlesProps {
  children?: ReactNode
}

function SpanArticles({ children }: spanArticlesProps) {
  return <section className="article-section">{children}</section>
}

export default SpanArticles