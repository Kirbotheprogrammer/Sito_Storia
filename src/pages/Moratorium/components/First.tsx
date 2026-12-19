import { useState } from "react";
import type { ReactNode } from "react";
import Icon from "@/components/shared/media/Icon/Icon";
import SecondButton from "@/components/shared/SequenceControls/SecondButton/SecondButton";
import DirButtonSqc from "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSequence";
import Footer from "@/components/shared/layout/Footer/Footer";
import List from "@/components/shared/data/List/List";
import "@/pages/PrisonSystem/components/Fourth_Part/Fourth_Part.css";
import "@/pages/Moratorium/components/First.css";
import Card_Object from "@/components/shared/data/ContentCard/Card-Object";
import Wrapper from "@/components/shared/layout/ContentWrapper/ContentWrapper";
import { FormattedText } from "@/components/shared/text/TextContent/TextContent"
import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock";
import SpanArticles from "@/components/shared/layout/ArticleSection/ArticleSection"
import Image from "@/components/shared/media/Image/Image"
import { TextContent } from "@/components/shared/text/TextContent/TextContent"
import italiadiritti from "../../../assets/Italiadiritti.jpg"
import ridusoprogius from "../../../assets/Ilprocessogiusto.jpg"
import ergiudi from "../../../assets/Giudizio.jpg"
import valpolobb from "../../../assets/libertapolitica.jpeg"

interface SezioneItem {
  id: number;
  numeroLabel: string;
  title: string;
  tags: string[];
  footerText: string;
  footerColor?: string;
  listData: string[];
  Title: string;
  descrizione: string;
  Icon?: ReactNode,
  img?: string
}

interface SezioneCards {
  IconList?: ReactNode
  listData: string[];
  Title: string;
  Icon: ReactNode,
  TitleList: string[];
}

const ICON_CARDS : SezioneCards[] = [
    {
        TitleList: ["Sospensione temporanea delle esecuzioni", "Tutela del diritto alla vita e della dignità umana", "Riduzione dell'utilizzo della pena capitale", "Garanzia di processi giusti"],
        IconList: <Icon name="check" color="var(--color-accent)" size={18} />,
        listData: ["Invitava gli Stati a fermare le esecuzioni capitali con l'obiettivo di arrivare all'abolizione definitiva della pena di morte.", "Mirava a proteggere la vita umana ed evitare soprattutto errori giudiziari irreparabili ai danni di persone innocenti.", "Chiedeva ai governi di limitare progressivamente il ricorso alla pena di morte nei propri ordinamenti.", "Sollecitava il pieno rispetto delle regole del giusto processo e dei diritti fondamentali degli imputati."],
        Icon: <Icon name="shield-check" color="var(--color-accent)" />,
        Title: "Cosa chiedeva l'ONU",
    },
    {
        TitleList: ["Nessun obbligo giuridico immediato", "Alcuni Stati continuarono ad applicarla", "Altri Stati avviarono un percorso di abolizione", "Crescita costante del consenso nel tempo"],
        IconList: <Icon name="warning" color="var(--color-focus)" size={18} />,
        listData: ["La risoluzione 62/149 non obbligava i Paesi ad abolire subito la pena di morte, ma costituiva un autorevole invito internazionale.", "I Paesi contrari (54 nel voto del 2007) mantennero la pena capitale nelle proprie leggi e continuarono a eseguire condanne.", "Diversi governi accolsero l’invito sospendendo di fatto le esecuzioni e iniziando riforme verso l’abolizione definitiva.", "Nelle votazioni successive (dal 2007 fino al 2024) il numero dei Paesi favorevoli è salito da 104 a 130."],
        Icon: <Icon name="landmark" color="var(--color-focus)" />,
        Title: "Effetti reali sugli Stati",
    }
];

const SEZIONI_DATA: SezioneItem[] = [
  {
    id: 1,
    numeroLabel: "01",
    title: "Il ruolo dell'Italia e i diritti umani",
    tags: ["18 Dicembre 2007 • Risoluzione 62/149"],
    footerText: "Il 18 dicembre 2007 venne approvata la risoluzione 62/149, con 104 voti favorevoli, 54 contrari e 29 astensioni. Anche l'Italia sostenne questa iniziativa, chiedendo agli Stati di sospendere le esecuzioni.",
    footerColor: "var(--color-accent)",
    Title: "Concetti chiave da ricordare",
    listData: [
        "Approvazione ufficiale della Risoluzione 62/149 il 18 dicembre 2007.", "Esito del voto: 104 favorevoli, 54 contrari e 29 astensioni.", "Sostegno diretto dell'Italia per chiedere agli Stati la sospensione delle esecuzioni."
    ],
    descrizione: "L'approvazione all'Assemblea Generale delle Nazioni Unite rappresentò un passaggio storico perché portò la questione della pena capitale sul piano universale dei diritti umani. L'Italia, insieme ai partner europei e a una coalizione interregionale, svolse un ruolo diplomatico di primo piano per ottenere la maggioranza dei voti.",
    img: italiadiritti
  },
  {
    id: 2,
    numeroLabel: "02",
    title: "Diritto alla vita ed errori giudiziari",
    tags: ["Obiettivo Umanitario"],
    footerText: "L'obiettivo principale era tutelare il diritto alla vita e la dignità umana, evitando soprattutto errori giudiziari che potrebbero portare alla morte di persone innocenti.",
    footerColor: "var(--color-accent)",
    listData: ["Tutela primaria del diritto fondamentale alla vita e della dignità umana.", "Prevenzione del rischio irreversibile di giustiziare persone innocenti.", "Riconoscimento della fallibilità di ogni sistema giudiziario umano."],
    Title: "Concetti chiave da ricordare",
    descrizione: "A differenza di qualsiasi altra sanzione detentiva, la pena di morte è irreversibile: se dopo un processo emerge una prova nuova o un errore giudiziario, non è più possibile rimediare. Per questo le Nazioni Unite hanno posto la salvaguardia della vita e della dignità della persona al centro della moratoria.",
    img: ergiudi
  },
  {
    id: 3,
    numeroLabel: "03",
    title: "Riduzione dell'uso e processi giusti",
    tags: ["Garanzie Legali"],
    footerText: "L'ONU invitava inoltre i governi a ridurre l'utilizzo della pena capitale e a garantire processi giusti.",
    footerColor: "var(--color-accent)",
    listData: ["Progressiva riduzione dei reati per cui è prevista la pena capitale.", "Garanzia di processi equi, trasparenti e con pieno diritto alla difesa.", "Rispetto degli standard internazionali sui diritti civili e politici."],
    Title: "Concetti chiave da ricordare",
    descrizione: "In attesa della completa abolizione, la risoluzione sollecitava gli Stati mantenitori a restringere al massimo l’applicazione della pena capitale, rispettando scrupolosamente il diritto alla difesa, l’imparzialità dei tribunali e tutte le garanzie del giusto processo.",
    img: ridusoprogius
  },
  {
    id: 4,
    numeroLabel: "04",
    title: "Valore politico e non obbligo immediato",
    tags: ["Effetti sugli Stati"],
    footerText: "La risoluzione non obbligava i Paesi ad abolire immediatamente la pena di morte, ma rappresentava un importante invito internazionale. Infatti, alcuni Stati continuarono a utilizzarla, mentre altri iniziarono un percorso verso la sua abolizione.",
    footerColor: "var(--color-accent)",
    listData: ["Nessun obbligo giuridico immediato di cancellare la pena capitale dai codici.", "Forte invito politico e morale riconosciuto dalla comunità internazionale.", "Risposte diverse nel mondo: alcuni Stati proseguirono, altri avviarono il percorso abolizionista."],
    Title: "Concetti chiave da ricordare",
    descrizione: "Le risoluzioni dell’Assemblea Generale ONU non sono giuridicamente vincolanti come i trattati, ma esercitano una forte pressione morale e diplomatica. Proprio questa gradualità ha permesso a diversi Paesi di fermare le esecuzioni nella pratica e avviare riforme legislative.",
    img: valpolobb
  },
];

export default function First() {
  const [active, setActive] = useState<number>(1);

  return (
    <section className="FirstSection moratorium-resolution-section">
      <div className="ButtonsContainers">
        {SEZIONI_DATA.map((sezione) => (
          <SecondButton
            key={sezione.id}
            onClick={() => setActive(sezione.id)}
            real_id={active}
            id_active={sezione.id}
            id={sezione.numeroLabel}
            Title={sezione.title}
          />
        ))}
      </div>

      <div className="SectionsWrapper">
        {SEZIONI_DATA.map((sezione) => (
          <DirButtonSqc
            key={sezione.id}
            Title={sezione.title}
            Active={active}
            RealNumber={sezione.id}
            tag={sezione.tags}
          >
            <div className="ContentHeader">
              <div className="Content">
                <Footer color={sezione.footerColor ?? "var(--color-accent)"}>
                  {sezione.footerText}
                </Footer>
                <TextContent content={sezione.descrizione} className="SectionDescription" />
                <List data={sezione.listData} Title={sezione.Title} />
              </div>
              <Image
                img={sezione.img}
                alt={` ${sezione.title}`}
                className="moratorium-resolution-image"
              />
            </div>
          </DirButtonSqc>
        ))}
      </div>
    <SpanArticles>

          <Wrapper>
        <FirstPartDiv Title="Argomenti a favore e contrari">
        <p className="SectionIntro"><FormattedText content="La pena di morte è un argomento molto discusso e presenta opinioni differenti." /></p>
        <div className="Card-Wrapper" id="increase">
        {ICON_CARDS.map((sezione) => (
            <Card_Object TitleList={sezione.TitleList} IconList={sezione.IconList} Icon={sezione.Icon}  Id={sezione.Title} Data={sezione.listData}></Card_Object>
        )
        )}
        </div>
        </FirstPartDiv>
    </Wrapper>
        </SpanArticles>
    </section>
  );
}
