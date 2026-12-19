import { useState } from 'react'
import FirstPartDiv from '@/components/shared/layout/ContentSection/SectionBlock'
import Image from '@/components/shared/media/Image/Image'
import { FormattedText } from '@/components/shared/text/TextContent/TextContent'
import './NessunoTocchiCainoPage.css'

const leaders = [
  {
    name: 'Rita Bernardini',
    role: 'Presidente',
    description: 'Partecipa alle campagne nonviolente, alle visite negli istituti di pena e alle iniziative di sensibilizzazione.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Rita_Bernardini_Rome_2014-09-20.jpg',
  },
  {
    name: "Sergio D'Elia",
    role: 'Segretario e cofondatore',
    description: 'Tra i promotori della nascita dell’associazione a Bruxelles nel 1993 e figura centrale nella riforma penale.',
    image: "https://upload.wikimedia.org/wikipedia/commons/0/02/Sergio_D%27Elia.jpg",
  },
  {
    name: 'Elisabetta Zamparutti',
    role: 'Tesoriera',
    description: 'Impegnata nel monitoraggio delle condizioni detentive e nella tutela dei diritti delle persone private della libertà.',
    image: 'https://nessunotocchicaino.it/media/elisabetta_zamparutti_5fd693d8c1.jpg?width=1920&quality=60&format=auto',
  },
]

const actionAreas = [
  {
    id: 'pena-morte',
    label: 'A. Pena di morte',
    title: 'La lotta contro la pena di morte nel mondo',
    text: 'Dal **1994** promuove campagne alle Nazioni Unite per la **moratoria universale delle esecuzioni capitali**; dal **1998** pubblica il rapporto annuale *La pena di morte nel mondo*, con banca dati aggiornata, conferenze internazionali, visite diplomatiche e appelli.',
    chart: (
      <div className="ntc-bar-chart" aria-label="Distribuzione delle attività contro la pena di morte">
        <div className="ntc-bar-chart__title">Attività principali</div>
        <div className="ntc-bar-chart__row">
          <span>Moratoria ONU e diplomazia</span>
          <div><i style={{ width: '40%' }} /> <b>40%</b></div>
        </div>
        <div className="ntc-bar-chart__row">
          <span>Rapporto annuale e banca dati</span>
          <div><i style={{ width: '35%' }} /> <b>35%</b></div>
        </div>
        <div className="ntc-bar-chart__row">
          <span>Missioni, conferenze e appelli</span>
          <div><i style={{ width: '25%' }} /> <b>25%</b></div>
        </div>
      </div>
    ),
  },
  {
    id: 'carcere',
    label: 'B. Carcere & «Spes contra spem»',
    title: 'Visite nelle carceri e diritto alla speranza',
    text: 'L’associazione promuove il **monitoraggio delle condizioni detentive**, incontri con persone private della libertà, missioni nelle strutture penitenziarie e campagne per **garanzie effettive**, **dignità della pena** e **diritto alla speranza**.',
    chart: (
      <div className="ntc-process-chart" aria-label="Percorso di monitoraggio del carcere">
        <div><b>1</b><span>Visite nelle strutture</span></div>
        <div><b>2</b><span>Monitoraggio e documentazione</span></div>
        <div><b>3</b><span>Segnalazioni e garanzie</span></div>
      </div>
    ),
  },
  {
    id: 'prevenzione',
    label: 'C. Prevenzione ante delictum',
    title: 'Prevenzione, legalità e garanzie',
    text: 'L’attività comprende **audizioni istituzionali**, iniziative di informazione e campagne su misure di prevenzione, contrasto alla criminalità organizzata e tutela delle **garanzie costituzionali** nel bilanciamento con la **sicurezza collettiva**.',
    chart: (
      <div className="ntc-prevention-chart" aria-label="Mappa delle attività di prevenzione">
        <div><span>Informazione</span></div>
        <div><span>Audizioni istituzionali</span></div>
        <div><span>Garanzie costituzionali</span></div>
        <div><span>Contrasto alla criminalità</span></div>
      </div>
    ),
  },
]

export default function NessunoTocchiCainoPage() {
  const [activeArea, setActiveArea] = useState(actionAreas[0].id)
  const currentArea = actionAreas.find((area) => area.id === activeArea) ?? actionAreas[0]

  return (
    <section className="ntc-page Articles">
      <div className="ntc-introduction">
        <FirstPartDiv Title="Giustizia senza vendetta" headingLevel={1}>
          Associazione nonviolenta e transnazionale impegnata nella difesa dei diritti umani, nell’abolizione della pena
          di morte e nella riforma del sistema penale e penitenziario. Costituente del Partito Radicale Nonviolento,
          Transnazionale e Transpartito, con sede centrale a Roma, status consultivo speciale presso le Nazioni Unite
          e partecipazione al Consiglio d’Europa.
        </FirstPartDiv>
      </div>

      <section className="ntc-section" aria-labelledby="origini">
        <h2 id="origini">1. Origini, nome e fondatori</h2>
        <div className="ntc-origin-grid">
          <article className="ntc-card">
            <h3>Fondazione a Bruxelles (1993)</h3>
            <p><FormattedText content={
              <>
              Nasce nel <strong>1993 a Bruxelles</strong> come lega di cittadini e parlamentari per l’abolizione della pena
              di morte nel mondo. Tra i principali promotori e fondatori figurano <strong>Marco Pannella</strong>,{' '}
              <strong>Mariateresa Di Lascia</strong>, <strong>Sergio D’Elia</strong> ed <strong>Emma Bonino</strong>.
              </>
            } /></p>
            <Image
              img="https://images.ctfassets.net/i01duvb6kq77/9tFSfjip3JOeaRPP7dHEV/e53cbb1d4c75813c531a1948f49084bc/03-hemicycle-SpaakBuildingUnderconstruction.jpg?w=1100&q=80&fm=webp"
              alt="Fondazione a Bruxelles nel 1993"
            />
          </article>

          <article className="ntc-card">
            <h3>Significato del nome (Genesi 4,15)</h3>
            <p><FormattedText content={
              <>
              «Il Signore impose a Caino un segno, perché non lo colpisse chiunque l’avesse incontrato». Nell’interpretazione
              tradotta dall’ebraico su impulso di <strong>Mariateresa Di Lascia</strong>, quel segno rappresenta il primo
              atto con cui la legge sottrae l’individuo alla vendetta privata.
              </>
            } /></p>
            <Image
              img="https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/CainkillshisbrotherAbel.jpg/500px-CainkillshisbrotherAbel.jpg"
              alt="Illustrazione biblica di Caino e Abele"
            />
          </article>
        </div>
      </section>

      <section className="ntc-section" aria-labelledby="struttura">
        <h2 id="struttura">2. Struttura, metodi nonviolenti e dirigenti</h2>
        <p className="ntc-lead"><FormattedText content={
          <>
          L’associazione opera attraverso metodi nonviolenti: campagne d’opinione, missioni diplomatiche, audizioni
          istituzionali, iniziative di sensibilizzazione e scioperi della fame e della sete.
          </>
        } /></p>
        <div className="ntc-leaders">
          {leaders.map((leader) => (
            <article className="ntc-leader" key={leader.name}>
              <Image img={leader.image} alt={leader.name} />
              <h3>{leader.name}</h3>
              <p className="ntc-role">{leader.role}</p>
              <p><FormattedText content={leader.description} /></p>
            </article>
          ))}
        </div>
      </section>

      <section className="ntc-section" aria-labelledby="azioni">
        <h2 id="azioni">3. Le principali aree d’azione</h2>
        <div className="ntc-tabs" role="tablist" aria-label="Aree d’azione">
          {actionAreas.map((area) => (
            <button
              type="button"
              role="tab"
              aria-selected={activeArea === area.id}
              className={activeArea === area.id ? 'is-active' : ''}
              key={area.id}
              onClick={() => setActiveArea(area.id)}
            >
              {area.label}
            </button>
          ))}
        </div>
        <article className="ntc-action-panel" role="tabpanel">
          <div>
            <h3>{currentArea.title}</h3>
            <p><FormattedText content={currentArea.text} /></p>
          </div>
          {currentArea.chart}
        </article>
      </section>

      <section className="ntc-section" aria-labelledby="dibattito">
        <h2 id="dibattito">4. Approccio e dibattito pubblico</h2>
        <div className="ntc-debate">
          <article className="ntc-card ntc-card--strengths">
            <h3>Punti di forza riconosciuti</h3>
            <p><FormattedText content={
              <>
              Ampio lavoro di documentazione internazionale sulla pena di morte, continuità del monitoraggio diretto nelle
              carceri e spinta a tenere alta l’attenzione sulle garanzie costituzionali, sul diritto alla speranza e sull’umanità
              della pena.
              </>
            } /></p>
          </article>
          <article className="ntc-card ntc-card--criticism">
            <h3>Critiche e posizioni contrarie</h3>
            <p><FormattedText content={
              <>
              Le posizioni su ergastolo ostativo, regimi detentivi speciali e misure di prevenzione patrimoniali o antimafia
              incontrano talvolta l’opposizione di chi ritiene tali strumenti indispensabili per contrastare la criminalità
              organizzata e tutelare la sicurezza collettiva o le vittime dei reati.
              </>
            } /></p>
          </article>
        </div>
      </section>
    </section>
  )
}
