import { useState } from "react";
import type { ReactNode } from "react";
import Icon from "@/components/shared/media/Icon/Icon";
import SecondButton from "@/components/shared/SequenceControls/SecondButton/SecondButton";
import DirButtonSqc from "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSequence";
import Footer from "@/components/shared/layout/Footer/Footer";
import List from "@/components/shared/data/List/List";
import Image from "@/components/shared/media/Image/Image";
import { TextContent } from "@/components/shared/text/TextContent/TextContent";
import ricerca from "../../../../assets/ricerca.jpg";
import mobilitazione from "../../../../assets/mobilitazione.jpg";
import prigionieri from "../../../../assets/prigionieri.png";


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
  Img?: string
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
    title: "Ricerca sul campo",
    tags: ["Primo fronte"],
    footerText: "Dei ricercatori indipendenti indagano e documentano le violazioni dei diritti umani attraverso prove e testimonianze dirette, pubblicando rapporti dettagliati.",
    footerColor: "var(--color-accent)",
    Title: "Punti principali",
    listData: [
        "Indagini condotte da ricercatori indipendenti.", "Raccolta di prove e testimonianze dirette.", "Pubblicazione di rapporti dettagliati sulle violazioni documentate."
    ],
    descrizione: "",
    Img: ricerca

  },
  {
    id: 2,
    numeroLabel: "02",
    title: "Mobilitazione e pressione",
    tags: ["Secondo fronte"],
    footerText: "Attraverso petizioni, raccolta firme, campagne mediatiche e educazione nelle scuole, l’organizzazione sensibilizza l’opinione pubblica e fa pressione su governi e istituzioni internazionali affinché cambino leggi ingiuste e fermino gli abusi.",
    footerColor: "var(--color-accent)",
    listData: ["Petizioni, raccolta firme, campagne mediatiche ed educazione nelle scuole.", "Sensibilizzazione dell’opinione pubblica.", "Pressione su governi e istituzioni internazionali per cambiare leggi ingiuste e fermare gli abusi."],
    Title: "Punti principali",
    descrizione: "",
    Img: mobilitazione

  },
  {
    id: 3,
    numeroLabel: "03",
    title: "Tutela dei prigionieri di coscienza",
    tags: ["Terzo fronte"],
    footerText: "Si batte per la liberazione immediata di chiunque sia incarcerato ingiustamente per le proprie idee o caratteristiche personali, purché non abbia fatto ricorso né istigato alla violenza.",
    footerColor: "var(--color-accent)",
    listData: ["Richiesta di liberazione immediata per chi è incarcerato ingiustamente.", "Tutela legata alle proprie idee o caratteristiche personali.", "Condizione essenziale: non aver fatto ricorso né istigato alla violenza."],
    Title: "Punti principali",
    descrizione: "",
    Img: prigionieri

  },

];

export default function Second() {
  const [active, setActive] = useState<number>(1);

  return (
    <>
    <section className="FirstSection">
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
              </div>
              <Image
                img={sezione.Img}
                alt={`${sezione.title}`}
                className="amnesty-content-image"
              />
            </div>
            <List data={sezione.listData} Title={sezione.Title} />
          </DirButtonSqc>
        ))}
      </div>
      </section>
      </>
  )  
    }