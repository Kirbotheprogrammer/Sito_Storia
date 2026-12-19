import '@/components/shared/data/LilCards/LilCards.css'
import { FormattedText } from '@/components/shared/text/TextContent/TextContent'

interface LilCardsProps {
  Title?: string
  Desc?: string
}

export default function LilCards({ Title, Desc }: LilCardsProps) {
  return (
    <article className="LilCards">
      {Title && <h4>{Title}</h4>}
      {Desc && <p><FormattedText content={Desc} /></p>}
    </article>
  )
}