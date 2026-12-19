import type { ReactNode } from 'react'
import { FormattedText } from '@/components/shared/text/TextContent/TextContent'
import '@/components/shared/data/List/List.css'

export interface ListProps {
  data?: readonly string[]
  type?: ReactNode
  type2?: ReactNode
  Title?: string
  TitleList?: readonly string[]
}

export default function List({
  TitleList,
  data = [],
  type,
  type2,
  Title,
}: ListProps) {
  return (
    <div className="List">
      {(type || Title) && (
        <div className="ListContent">
          {type}
          {Title && <h3>{Title}</h3>}
        </div>
      )}
      <ul className="ListContainerCs">
        {data.map((value, index) => (
          <li className="ListGrid" key={`${index}-${value}`}>
            <div className="HeaderList">
              {type2}
              {TitleList?.[index] && <h4>{TitleList[index]}</h4>}
            </div>
            <p><FormattedText content={value} /></p>
          </li>
        ))}
      </ul>
    </div>
  )
}
