import { useState } from "react";
import type { ReactNode } from "react";
import Icon from "@/components/shared/media/Icon/Icon";
import SecondButton from "@/components/shared/SequenceControls/SecondButton/SecondButton";
import DirButtonSqc from "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSequence";
import Footer from "@/components/shared/layout/Footer/Footer";
import Image from "@/components/shared/media/Image/Image";
import { TextContent } from "@/components/shared/text/TextContent/TextContent";
import "@/pages/PrisonSystem/components/Fourth_Part/Fourth_Part.css";
import "@/pages/Moratorium/components/First.css"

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
  Img: string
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
    title: "Universalità",
    tags: ["Principio cardine"],
    footerText: "Appartengono a ogni essere umano, senza distinzione di etnia, genere, religione, nazionalità, orientamento sessuale o opinione politica.",
    footerColor: "var(--color-accent)",
    Title: "Concetti chiave da ricordare",
    listData: [
        "Approvazione ufficiale della Risoluzione 62/149 il 18 dicembre 2007.", "Esito del voto: 104 favorevoli, 54 contrari e 29 astensioni.", "Sostegno diretto dell'Italia per chiedere agli Stati la sospensione delle esecuzioni."
    ],
    descrizione: "Ogni persona in qualunque parte del mondo è titolare degli stessi diritti umani inalienabili.",
    Img: new URL("../../../../assets/universalita.jpg", import.meta.url).href,
  },
  {
    id: 2,
    numeroLabel: "02",
    title: "Indivisibilità",
    tags: ["Principio cardine"],
    footerText: "Tutti i diritti hanno lo stesso valore e nessuno può essere considerato secondario.",
    footerColor: "var(--color-accent)",
    listData: [""],
    Title: "",
    descrizione: "Non esiste una gerarchia che renda alcuni diritti meno importanti o sacrificabili rispetto ad altri.",
    Img: new URL("../../../../assets/indivisibilita.jpg", import.meta.url).href,

  },
  {
    id: 3,
    numeroLabel: "03",
    title: "Interdipendenza",
    tags: ["Principio cardine"],
    footerText: "Il rispetto di un diritto è strettamente legato alla realizzazione di tutti gli altri.",
    footerColor: "var(--color-accent)",
    listData: [""],
    Title: "",
    descrizione: "La tutela effettiva di ciascun diritto rafforza e rende possibile l’esercizio complessivo dei diritti umani.",
    Img: new URL("../../../../assets/interdipendenza.jpg", import.meta.url).href,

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
                alt={`Immagine relativa a ${sezione.title}`}
                className="amnesty-content-image"
              />
            </div>
          </DirButtonSqc>
        ))}
      </div>
      </section>
      </>
  )  
    }