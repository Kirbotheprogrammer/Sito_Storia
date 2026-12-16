import { useState, type ReactNode } from "react";
import SecondButton from "@/components/shared/SequenceControls/SecondButton/SecondButton";
import DirButtonSqc from "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSequence";
import List from "@/components/shared/data/List/List";
import Image from "@/components/shared/media/Image/Image";
import { TextContent } from "@/components/shared/text/TextContent/TextContent";
import '@/pages/Antigone/components/Antigone.css'
import conddetenz from "../../../assets/Grafico.png"
import minordetenz from "../../../assets/carcere-minorile-torino.jpg"
import europdetenz from "../../../assets/europaobs.png"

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
  Icon?: ReactNode;
  img?: string;
}

export interface SezioneCards {
  IconList?: ReactNode;
  listData: string[];
  Title: string;
  Icon: ReactNode;
  TitleList: string[];
}

const SEZIONI_DATA: SezioneItem[] = [
  {
    id: 1,
    numeroLabel: "01",
    title: "Osservatorio sulle condizioni di detenzione in Italia",
    tags: ["Dal 1998 • Circa 80 osservatori volontari"],
    footerText:
      "",
    footerColor: "blue",
    Title: "",
    listData: [
      "Redazione e aggiornamento pubblico sul sito dell’Associazione di relazioni sui singoli istituti.",
      "Realizzazione di video e gallerie fotografiche relative alle varie carceri.",
      "Pubblicazione di rapporti annuali basati sulle constatazioni dirette degli osservatori.",
      "Nel maggio 2025 ha documentato un tasso di sovraffollamento reale del 133% nelle carceri.",
    ],
    descrizione:
      "Nato nel 1998, coinvolge circa 80 osservatori volontari autorizzati dal Ministero della Giustizia su base regionale e nazionale a visitare gli istituti penitenziari italiani per adulti, anche con l’utilizzo di videocamere.",
    img: conddetenz,
    },
  {
    id: 2,
    numeroLabel: "02",
    title: "Osservatorio sugli istituti penali per minorenni",
    tags: ["Dal 2008 • 17 istituti penali per minorenni"],
    footerText:
      "",
    footerColor: "blue",
    listData: [
      "Visite dirette autorizzate nei 17 istituti penali per minorenni sul territorio nazionale.",
      "Documentazione anche tramite videocamere delle condizioni detentive dei minori.",
      "Rapporti periodici considerati di grande rilievo dai giudici minorili, che hanno periodicamente invitato a presentarne i contenuti ai propri consociati.",
    ],
    Title: "",
    descrizione:
      "Dal 2008 Antigone è autorizzata a visitare, anche con l’uso di videocamere, i 17 istituti penali per minorenni in Italia, pubblicando rapporti periodici sulla giustizia e sulle carceri minorili.",
      img: minordetenz,
    },
  {
    id: 3,
    numeroLabel: "03",
    title: "Osservatorio europeo sulle condizioni di detenzione (European Prison Observatory)",
    tags: ["Dal 2003 • Rete di 9 Stati • Sostenuto dall’UE"],
    footerText:
      "",
    footerColor: "blue",
    listData: [
      "Rete di organizzazioni, anche accademiche, impegnata nella ricerca comparata sui sistemi penitenziari.",
      "Attività di advocacy per influenzare le politiche penali e penitenziarie nazionali e sovranazionali.",
      "Rafforzamento dei meccanismi di tutela dei diritti umani nei luoghi di privazione della libertà.",
      "Monitoraggio costante della situazione nelle carceri europee durante la pandemia del COVID-19.",
    ],
    Title: "",
    descrizione:
      "Dal 2003 Antigone è alla guida dello European Prison Observatory, che coinvolge a oggi nove Stati ed è sostenuto dall’Unione Europea.",
    img: europdetenz,
    },
  
];

export default function First() {
  const [active, setActive] = useState<number>(1);

  return (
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
                <TextContent content={sezione.descrizione} className="SectionDescription" />
                <List data={sezione.listData} Title={sezione.Title} />
              </div>
              <Image
                img={sezione.img}
                alt={`${sezione.title}`}
                className="image-placeholder--portrait"
              />
            </div>
            
          </DirButtonSqc>
        ))}
      </div>
    </section>
  );
}
