import '@/components/shared/data/LilCards/LilCards.css'

interface LilCardsProps {
  Title?: string
  Desc?: string
}

export default function LilCards({ Title, Desc }: LilCardsProps) {
  return (
    <article className="LilCards">
      {Title && <h4>{Title}</h4>}
      {Desc && <p>{Desc}</p>}
    </article>
  )
}