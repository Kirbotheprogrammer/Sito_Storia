import type { ReactNode } from 'react'
import List from '@/components/shared/data/List/List'
import { TextContent, TextValue } from '@/components/shared/text/TextContent/TextContent'
import '@/components/shared/data/ContentCard/Card_Object.css'

interface CardProps {
  id?: number
  Title?: string
  Description?: ReactNode
  Data?: readonly string[]
  Id?: string
  Icon?: ReactNode
  IconList?: ReactNode
  TitleList?: readonly string[]
}

function Card_Object({
  id,
  Title,
  Description,
  Id,
  Icon,
  Data,
  IconList,
  TitleList,
}: CardProps) {
  return (
    <article className="Card">
      {(Icon || Id || id != null || Title) && (
        <header className="Card-Header">
          {Icon}
          <div className="Card-HeaderContent">
          {(Id || id != null) && (
            <span className="Card-Title">{Id ?? `Tipologia ${id}`}</span>
          )}
            {Title && <h3>{Title}</h3>}
          </div>
        </header>
      )}
      {Description != null && (
        <div className="Card-Desc">
          {typeof Description === 'string' ? (
            <TextContent content={Description} />
          ) : (
            <TextValue>{Description}</TextValue>
          )}
        </div>
      )}
      {Data != null && (
        <List TitleList={TitleList} type2={IconList} data={Data} />
      )}
    </article>
  )
}

export default Card_Object