import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import DirButtonSqc from "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSequence"
import SecondButton from "@/components/shared/SequenceControls/SecondButton/SecondButton"
import { useState } from "react"
import Wrapper from "@/components/shared/layout/ContentWrapper/ContentWrapper"
import List from "@/components/shared/data/List/List"
import "@/pages/Antigone/components/Antigone.css"
import Image from "@/components/shared/media/Image/Image"
import LilCards from "@/components/shared/data/LilCards/LilCards"
import First from "@/pages/Antigone/components/Part2"
import Footer from "@/components/shared/layout/Footer/Footer"
import { FormattedText } from "@/components/shared/text/TextContent/TextContent"
import Polisportiva from "@/pages/Antigone/components/Polisportiva"
import Icon from "@/components/shared/media/Icon/Icon"
import sovraffollamento from "../../../assets/sovraffollamento.png"
import antigone from "../../../assets/Antigone.jpg"
import attivita from "../../../assets/Attivita e campagna.jpg"
import rock from "../../../assets/jailhouse.jpg"
import tutela from "../../../assets/i diritti non si arrestano.png"

interface AntigoneProps{
    Title: string,
    ButtonText: string,
    TitleFooter1: string,
    Footer1: string,
    id: number
}

interface Cards{
    Title: string,
    Description: string,
}

const data : AntigoneProps[] = [
{
    Title: "Fondazione a Roma",
    ButtonText: "1991",
    TitleFooter1: "",
    Footer1: "Nasce l'Associazione Antigone con sede centrale a Roma per la tutela dei diritti e delle garanzie nel sistema penale e penitenziario. Primo presidente: Mauro Palma (1991–1999).",
    id: 1
},
{
    Title: "Osservatorio Detenzione Adulti",
    ButtonText: "1998",
    TitleFooter1: "",
    Footer1: "Nasce l’Osservatorio sulle condizioni di detenzione in Italia: circa 80 osservatori volontari autorizzati dal Ministero della Giustizia visitano le carceri anche con videocamere.",
    id: 2
},
{
    Title: "European Prison Observatory",
    ButtonText: "2003",
    TitleFooter1: "",
    Footer1: "Antigone assume la guida dello European Prison Observatory, rete sostenuta dall’Unione Europea che coinvolge nove Stati per ricerca comparata e advocacy.",
    id: 3
},
{
    Title: "Presidenza Gonnella e Rivista «Antigone»",
    ButtonText: "2005-2006",
    TitleFooter1: "",
    Footer1: "Dal 2005 Patrizio Gonnella è presidente di Antigone. Dal gennaio 2006 viene pubblicata la rivista «Antigone», diretta scientificamente dal prof. Claudio Sarzotti (Università di Torino).",
    id: 4
},
{
    Title: "Osservatorio Minorile e Difensore Civico",
    ButtonText: "2008",
    TitleFooter1: "",
    Footer1: "Antigone ottiene l’autorizzazione a visitare i 17 istituti penali per minorenni in Italia e, nel settembre 2008, istituisce il Difensore civico delle persone private della libertà.",
    id: 5
},
{
    Title: "Nasce Jailhouse Rock",
    ButtonText: "2010",
    TitleFooter1: "",
    Footer1: "Va in onda settimanalmente la trasmissione radiofonica Jailhouse Rock, condotta da Patrizio Gonnella e Susanna Marietti con il Giornale Radio dal Carcere (Grc).",
    id: 6
},
{
    Title: "Processo Santa Maria Capua Vetere",
    ButtonText: "2020-2022",
    TitleFooter1: "",
    Footer1: "A seguito delle violenze del 6 aprile 2020, l’esposto di Antigone porta al rinvio a giudizio di oltre cento tra agenti e funzionari; nel febbraio 2022 l’associazione è ammessa parte civile.",
    id: 7
},
{
    Title: "Sovraffollamento reale al 133%",
    ButtonText: "Maggio 2025",
    TitleFooter1: "",
    Footer1: "Nel maggio 2025 l’Osservatorio sulle condizioni di detenzione in Italia documenta un tasso di sovraffollamento reale del 133% negli istituti penitenziari italiani.",
    id:8
}
]

const ListData = [
    "Promozione e tutela dei diritti delle persone private della libertà",
    "Raccolta e divulgazione di informazioni sulla realtà carceraria",
    "Consulenza e tutela legale ai detenuti sull’esecuzione della pena",
    "Sensibilizzazione culturale e politica in ambito penale e penitenziario",
    "Predisposizione di proposte di legge e linee emendative",
    "Attività di ricerca in ambito nazionale e internazionale"
]

const Card : Cards[] = [
    {
        Title: "Abolizione della pena dell’ergastolo",
        Description: "Alle campagne di Antigone si devono le leggi introduttive del Garante nazionale delle persone private della libertà e del crimine di tortura nel Codice penale italiano."
    },
    {
        Title: "Garante nazionale e reato di tortura",
        Description: "Campagna portata avanti negli anni contro la pena perpetua a tutela dei principi costituzionali."
    },
    {
        Title: "Migliaia di ricorsi alla CEDU",
        Description: "Presentazione di migliaia di ricorsi alla Corte europea dei diritti dell’uomo a difesa della dignità dei detenuti."
    }
]

export default function Antigone(){
    const[Active, setActive] = useState(1)

    return(
        <>
        <section className="Articles">
        <FirstPartDiv Title="L'Associazione Antigone" >Fondata nel 1991, l'Associazione Antigone è un'associazione italiana, con sede centrale a Roma, che si interessa della tutela dei diritti e delle garanzie nel sistema penale e penitenziario.</FirstPartDiv>
    <div className="ButtonsContainers">
    {data.map((value => 
    <SecondButton onClick={()=>setActive(value.id)} real_id={Active} id_active={value.id} id={`${value.ButtonText}`}  />
    ))}
    </div>
    <div>

    {data.map((value =>
        <DirButtonSqc
        key={value.id}
        content={value.Footer1}
        Title1={value.TitleFooter1}
        Title={value.Title}
        Active={Active}
        RealNumber={value.id}
        />
    ))}

    <Image
        img={sovraffollamento}
        alt="Sovraffollamento e condizioni delle celle"
    />

    
    </div>
    <div className="AntigoneWrap">
    <Wrapper>
    <FirstPartDiv Title="Attività, advocacy e campagne storiche">Antigone svolge attività di advocacy (l'insieme delle azioni messe in atto da individui, gruppi o organizzazioni per influenzare le decisioni politiche, economiche e sociali a favore di una causa, di un diritto o di una categoria di persone) a livello locale, nazionale e internazionale.</FirstPartDiv>
    <div className="ListAntigone">
    <div className="antigone-activities">
    <div className="antigone-activities__list">
    <List Title="Ambiti operativi dell'Associazione" data={ListData} type2={<Icon name="check" color="var(--color-accent)" size={18} />} />
    </div>
    <h4>Risultati</h4>
    <div className="CardContainerAntigone">
        {Card.map((value =>
            <LilCards key={value.Title} Title={value.Title} Desc={value.Description} />
        ))}
    </div>
    </div>
    </div>
    </Wrapper>
    <Image 
    img={attivita}
    alt="Attività e campagne dell’Associazione Antigone" />
    </div>
    <div className="AntigoneWrap">
    <First />
    </div>

    <div className="AntigoneWrap">
    <Wrapper>
    <div className="AntigoneCopy">
    <FirstPartDiv Title="Il Difensore civico e l'impegno nei processi">Settembre 2008 • Figura non istituzionale</FirstPartDiv>
    </div>
    <Footer color="var(--color-accent)">
        <h2>Il difensore civico delle persone private della libertà</h2>
        <p><FormattedText content="Nel settembre 2008 Antigone ha istituito un proprio difensore civico per la tutela dei diritti delle persone private della libertà. Si tratta di una figura non istituzionale che rafforza gli strumenti di tutela dei diritti umani e dei diritti delle persone private della libertà, prestando assistenza amministrativa e legale a vantaggio dei detenuti ristretti in tutte le carceri italiane." /></p>
        <LilCards Title={"Carcere di Santa Maria Capua Vetere (6 aprile 2020 – Febbraio 2022)"} Desc={"Antigone è coinvolta in diversi procedimenti penali che hanno per oggetto violenze, torture, abusi, maltrattamenti o decessi avvenuti in vari istituti penitenziari del Paese, nonché in procedimenti dinanzi alla Corte Europea dei Diritti dell'Uomo."}></LilCards>
    </Footer>
    </Wrapper>
    <Image 
    img={tutela}
    alt="Tutela dei diritti nelle carceri italiane" />
    </div>

<div className="AntigoneWrap">
  <Wrapper>
    <div className="AntigoneCopy">
      <FirstPartDiv Title="Cultura, comunicazione e progetti sociali">
      </FirstPartDiv>
    </div>

    <div className="LilCardsColumn">
      <LilCards
        Title={"La rivista «Antigone»"}
        Desc={
          "Dal gennaio del 2006 l'Associazione pubblica la rivista di critica del sistema penale e penitenziario «Antigone», sotto la direzione scientifica del prof. Claudio Sarzotti dell'Università di Torino."
        }
      />
      <LilCards
        Title={"Jailhouse Rock"}
        Desc={"Jailhouse Rock. Suoni, suonatori e suonati dal mondo delle prigioni è una trasmissione radiofonica curata dall'associazione Antigone e condotta da Patrizio Gonnella e Susanna Marietti, rispettivamente presidente e coordinatrice dell'associazione. Partita da Radio Popolare e inserita nel palinsesto di molte altre radio private nelle principali città italiane, unisce storie di musica e di carcere: alla trasmissione collaborano detenuti da molte carceri italiane, realizzando un Giornale Radio dal Carcere settimanale (Grc) e proponendo reinterpretazioni degli artisti ascoltati in puntata."}
      />
    </div>

    <Image 
    img={rock}
    alt="Progetti culturali e sociali di Antigone" />
  </Wrapper>
  <Polisportiva />
</div>

        </section>
        </>
    )
}