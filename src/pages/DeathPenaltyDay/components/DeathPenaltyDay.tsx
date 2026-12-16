import { TextContent } from '@/components/shared/text/TextContent/TextContent'
import { getTextField } from '@/components/shared/text/TextContent/textFields'
import SectionHeader from '@/components/shared/layout/SectionHeader/SectionHeader'
import content from '@/pages/DeathPenaltyDay/components/deathPenaltyDayContent'
import AbolitionReasons from '@/pages/DeathPenaltyDay/components/sections/AbolitionReasons'
import GlobalSituation from '@/pages/DeathPenaltyDay/components/sections/GlobalSituation'
import ItalyTimeline from '@/pages/DeathPenaltyDay/components/sections/ItalyTimeline'
import '@/pages/DeathPenaltyDay/components/DeathPenaltyDay.css'
import PageHero from '@/app/SiteLayout/PageHero'
import Image from '@/components/shared/media/Image/Image'
import worldDayImage from '@/assets/PENADIMORTE.jpg'
import giornmond from "../../../assets/Giornata-ONU_pena-di-morte_ITA.png"

const heroStats = [
  {
    value: getTextField(content, 'hero.stat-2003.value'),
    label: getTextField(content, 'hero.stat-2003.label'),
  },
  {
    value: getTextField(content, 'hero.stat-2007.value'),
    label: getTextField(content, 'hero.stat-2007.label'),
  },
]

const sectionLinks = [
  { href: '#global', label: 'Situazione globale' },
  { href: '#italy', label: 'Ruolo dell’Italia' },
  { href: '#reasons', label: 'Perché abolirla' },
]

function DeathPenaltyDay() {
  return (
    <article className="death-penalty-day">
      <PageHero
        className="death-penalty-day-hero"
        eyebrow={getTextField(content, 'hero.eyebrow')}
        title={getTextField(content, 'hero.title')}
        description={getTextField(content, 'hero.description')}
        image={giornmond}
        imageAlt="Immagine della giornata mondiale contro la pena di morte"
      >
          <div className="death-penalty-day__stats">
            {heroStats.map(({ value, label }) => (
              <div className="death-penalty-day__stat" key={value}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <nav className="death-penalty-day__toc" aria-label="Esplora gli argomenti">
            {sectionLinks.map(({ href, label }, index) => (
              <a href={href} key={href}>
                <span aria-hidden="true">{index + 1}</span>
                {label}
              </a>
            ))}
          </nav>
      </PageHero>

      <div className="death-penalty-day__sections">
        <GlobalSituation />
        <Image
          img={worldDayImage}
          alt="Manifesto di Amnesty International contro la pena di morte"
          className="death-penalty-day__world-image"
        />
        <ItalyTimeline />
        <AbolitionReasons />

        <section className="death-penalty-day__closing" aria-labelledby="closing-title">
          <SectionHeader
            className="death-penalty-day__closing-header"
            eyebrow={getTextField(content, 'closing.eyebrow')}
            title={getTextField(content, 'closing.title')}
            level={2}
            id="closing-title"
          />
          <TextContent content={getTextField(content, 'closing.description')} />
        </section>
      </div>
    </article>
  )
}

export default DeathPenaltyDay
