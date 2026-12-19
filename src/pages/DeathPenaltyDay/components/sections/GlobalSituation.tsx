import { useState } from 'react'
import type { CSSProperties } from 'react'
import { getTextField } from '@/components/shared/text/TextContent/textFields'
import { FormattedText } from '@/components/shared/text/TextContent/TextContent'
import SectionHeader from '@/components/shared/layout/SectionHeader/SectionHeader'
import content from '@/pages/DeathPenaltyDay/components/deathPenaltyDayContent'
import '@/pages/DeathPenaltyDay/components/sections/GlobalSituation.css'

type View = 'abolition' | 'application'

const views: { id: View; field: string; percentage: number }[] = [
  { id: 'abolition', field: 'global.abolition', percentage: 68 },
  { id: 'application', field: 'global.application', percentage: 32 },
]

function GlobalSituation() {
  const [activeView, setActiveView] = useState<View>('abolition')
  const selectedView = views.find(({ id }) => id === activeView)

  if (!selectedView) {
    throw new Error(`Vista globale non configurata: ${activeView}`)
  }

  const field = selectedView.field
  const chartStyle: CSSProperties & { '--chart-value': string } = {
    '--chart-value': `${selectedView.percentage}%`,
  }

  return (
    <section className="death-penalty-day__section" id="global" aria-labelledby="global-title">
      <SectionHeader
        className="death-penalty-day__section-header"
        eyebrow={getTextField(content, 'global.eyebrow')}
        title={getTextField(content, 'global.title')}
        level={2}
        id="global-title"
      />

      <div className="global-panel">
        <div className="global-panel__controls" role="group" aria-label="Confronta i dati globali">
          <button
            type="button"
            aria-pressed={activeView === 'abolition'}
            onClick={() => setActiveView('abolition')}
          >
            {getTextField(content, 'global.tab-abolition')}
          </button>
          <button
            type="button"
            aria-pressed={activeView === 'application'}
            onClick={() => setActiveView('application')}
          >
            {getTextField(content, 'global.tab-application')}
          </button>
        </div>

        <div className="global-panel__content">
          <div
            className="global-chart"
            role="img"
            aria-label={`${selectedView.percentage}%: ${getTextField(content, `${field}.metric-label`)}`}
            style={chartStyle}
          >
            <span>{getTextField(content, `${field}.metric`)}</span>
          </div>
          <div className="global-panel__copy" aria-live="polite">
            <h3>{getTextField(content, `${field}.title`)}</h3>
            <p className="global-panel__metric-label">
              {getTextField(content, `${field}.metric-label`)}
            </p>
            <p><FormattedText content={getTextField(content, `${field}.description`)} /></p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default GlobalSituation
