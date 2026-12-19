import { useState } from 'react'
import { getTextField } from '@/components/shared/text/TextContent/textFields'
import { FormattedText } from '@/components/shared/text/TextContent/TextContent'
import SectionHeader from '@/components/shared/layout/SectionHeader/SectionHeader'
import content from '@/pages/DeathPenaltyDay/components/deathPenaltyDayContent'
import '@/pages/DeathPenaltyDay/components/sections/ItalyTimeline.css'

const milestones = [
  {
    id: '1948',
    date: getTextField(content, 'italy.step-1948.date'),
    title: getTextField(content, 'italy.step-1948.title'),
    summary: getTextField(content, 'italy.step-1948.summary'),
    description: getTextField(content, 'italy.step-1948.description'),
  },
  {
    id: '1994',
    date: getTextField(content, 'italy.step-1994.date'),
    title: getTextField(content, 'italy.step-1994.title'),
    summary: getTextField(content, 'italy.step-1994.summary'),
    description: getTextField(content, 'italy.step-1994.description'),
  },
  {
    id: 'onu',
    date: getTextField(content, 'italy.step-onu.date'),
    title: getTextField(content, 'italy.step-onu.title'),
    summary: getTextField(content, 'italy.step-onu.summary'),
    description: getTextField(content, 'italy.step-onu.description'),
  },
]

function ItalyTimeline() {
  const [activeId, setActiveId] = useState(milestones[0].id)
  const activeMilestone = milestones.find(({ id }) => id === activeId)

  if (!activeMilestone) {
    throw new Error(`Tappa della timeline non configurata: ${activeId}`)
  }

  return (
    <section className="death-penalty-day__section" id="italy" aria-labelledby="italy-title">
      <SectionHeader
        className="death-penalty-day__section-header"
        eyebrow={getTextField(content, 'italy.eyebrow')}
        title={getTextField(content, 'italy.title')}
        level={2}
        id="italy-title"
      />

      <div className="italy-timeline">
        <div className="italy-timeline__steps" role="group" aria-label="Tappe dell'abolizione in Italia">
          {milestones.map(({ id, date, title, summary }, index) => (
            <button
              type="button"
              className={`italy-timeline__step${id === activeId ? ' is-active' : ''}`}
              key={id}
              aria-pressed={id === activeId}
              onClick={() => setActiveId(id)}
            >
              <span className="italy-timeline__date">{date}</span>
              <span className="italy-timeline__index">Tappa {String(index + 1).padStart(2, '0')}</span>
              <strong>{title}</strong>
              <span className="italy-timeline__summary"><FormattedText content={summary} /></span>
            </button>
          ))}
        </div>

        <article className="italy-timeline__detail" aria-live="polite">
          <p className="death-penalty-day__eyebrow">{activeMilestone.date}</p>
          <h3>{activeMilestone.title}</h3>
          <p><FormattedText content={activeMilestone.description} /></p>
        </article>
      </div>
    </section>
  )
}

export default ItalyTimeline
