import { useState } from 'react'
import { getTextField } from '@/components/shared/text/TextContent/textFields'
import { FormattedText } from '@/components/shared/text/TextContent/TextContent'
import SectionHeader from '@/components/shared/layout/SectionHeader/SectionHeader'
import Image from '@/components/shared/media/Image/Image'
import content from '@/pages/DeathPenaltyDay/components/deathPenaltyDayContent'
import '@/pages/DeathPenaltyDay/components/sections/AbolitionReasons.css'
import irreversibleImage from '@/assets/Condanna a morte.jpg'
import lifeImage from '@/assets/Rispettoedignità.jpg'
import deterrenceImage from '@/assets/Responsabilità penale.jpg'
import equalityImage from '@/assets/Giudizio.jpg'

const reasonImages = [
  { src: irreversibleImage, alt: 'Immagine sulla pena di morte e la sua irreversibilità' },
  { src: lifeImage, alt: 'Immagine sul rispetto della vita e della dignità umana' },
  { src: deterrenceImage, alt: 'Immagine della giustizia nel dibattito sulla deterrenza' },
  { src: equalityImage, alt: 'Immagine sulle disuguaglianze nell’applicazione della giustizia' },
]

const reasons = [1, 2, 3, 4].map((number) => ({
  id: `reason-${number}`,
  title: getTextField(content, `reasons.${number}.title`),
  summary: getTextField(content, `reasons.${number}.summary`),
  description: getTextField(content, `reasons.${number}.description`),
  image: reasonImages[number - 1],
}))

function AbolitionReasons() {
  const [openReason, setOpenReason] = useState<string | null>(reasons[0].id)

  return (
    <section className="death-penalty-day__section" id="reasons" aria-labelledby="reasons-title">
      <SectionHeader
        className="death-penalty-day__section-header"
        eyebrow={getTextField(content, 'reasons.eyebrow')}
        title={getTextField(content, 'reasons.title')}
        summary={getTextField(content, 'reasons.intro')}
        level={2}
        id="reasons-title"
      />

      <div className="abolition-reasons">
        {reasons.map(({ id, title, summary, description, image }, index) => {
          const isOpen = openReason === id
          const panelId = `${id}-details`

          return (
            <article className={`reason-card${isOpen ? ' is-open' : ''}`} key={id}>
              <div className="reason-card__image">
                <Image img={image.src} alt={image.alt} />
              </div>
              <button
                type="button"
                className="reason-card__toggle"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenReason(isOpen ? null : id)}
              >
                <span className="reason-card__topline">
                  <span>Argomento {String(index + 1).padStart(2, '0')}</span>
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </span>
                <strong>{title}</strong>
                <span className="reason-card__summary"><FormattedText content={summary} /></span>
              </button>
              <div className="reason-card__details" id={panelId} hidden={!isOpen}>
                <p><FormattedText content={description} /></p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default AbolitionReasons
