import { useState, type ReactNode } from "react";
import SecondButton from "@/components/shared/SequenceControls/SecondButton/SecondButton";
import DirButtonSqc from "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSequence";
import List from "@/components/shared/data/List/List";
import Image from "@/components/shared/media/Image/Image";
import { TextContent } from "@/components/shared/text/TextContent/TextContent";
import '@/pages/Antigone/components/Antigone.css'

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
    title: "Il ruolo dell'Italia e i diritti umani",
    tags: ["18 Dicembre 2007 • Risoluzione 62/149"],
    footerText:
      "Il 18 dicembre 2007 venne approvata la risoluzione 62/149, con 104 voti favorevoli, 54 contrari e 29 astensioni. Anche l'Italia sostenne questa iniziativa, chiedendo agli Stati di sospendere le esecuzioni.",
    footerColor: "blue",
    Title: "Concetti chiave da ricordare",
    listData: [
      "Approvazione ufficiale della Risoluzione 62/149 il 18 dicembre 2007.",
      "Esito del voto: 104 favorevoli, 54 contrari e 29 astensioni.",
      "Sostegno diretto dell'Italia per chiedere agli Stati la sospensione delle esecuzioni.",
    ],
    descrizione:
      "L'approvazione all'Assemblea Generale delle Nazioni Unite rappresentò un passaggio storico perché portò la questione della pena capitale sul piano universale dei diritti umani. L'Italia, insieme ai partner europei e a una coalizione interregionale, svolse un ruolo diplomatico di primo piano per ottenere la maggioranza dei voti.",
    },
  {
    id: 2,
    numeroLabel: "02",
    title: "Diritto alla vita ed errori giudiziari",
    tags: ["Obiettivo Umanitario"],
    footerText:
      "L'obiettivo principale era tutelare il diritto alla vita e la dignità umana, evitando soprattutto errori giudiziari che potrebbero portare alla morte di persone innocenti.",
    footerColor: "blue",
    listData: [
      "Tutela primaria del diritto fondamentale alla vita e della dignità umana.",
      "Prevenzione del rischio irreversibile di giustiziare persone innocenti.",
      "Riconoscimento della fallibilità di ogni sistema giudiziario umano.",
    ],
    Title: "Concetti chiave da ricordare",
    descrizione:
      "A differenza di qualsiasi altra sanzione detentiva, la pena di morte è irreversibile: se dopo un processo emerge una prova nuova o un errore giudiziario, non è più possibile rimediare. Per questo le Nazioni Unite hanno posto la salvaguardia della vita e della dignità della persona al centro della moratoria.",
    },
  {
    id: 3,
    numeroLabel: "03",
    title: "Riduzione dell'uso e processi giusti",
    tags: ["Garanzie Legali"],
    footerText:
      "L'ONU invitava inoltre i governi a ridurre l'utilizzo della pena capitale e a garantire processi giusti.",
    footerColor: "blue",
    listData: [
      "Progressiva riduzione dei reati per cui è prevista la pena capitale.",
      "Garanzia di processi equi, trasparenti e con pieno diritto alla difesa.",
      "Rispetto degli standard internazionali sui diritti civili e politici.",
    ],
    Title: "Concetti chiave da ricordare",
    descrizione:
      "In attesa della completa abolizione, la risoluzione sollecitava gli Stati mantenitori a restringere al massimo l’applicazione della pena capitale, rispettando scrupolosamente il diritto alla difesa, l’imparzialità dei tribunali e tutte le garanzie del giusto processo.",
    },
  {
    id: 4,
    numeroLabel: "04",
    title: "Valore politico e non obbligo immediato",
    tags: ["Effetti sugli Stati"],
    footerText:
      "La risoluzione non obbligava i Paesi ad abolire immediatamente la pena di morte, ma rappresentava un importante invito internazionale. Infatti, alcuni Stati continuarono a utilizzarla, mentre altri iniziarono un percorso verso la sua abolizione.",
    footerColor: "blue",
    listData: [
      "Nessun obbligo giuridico immediato di cancellare la pena capitale dai codici.",
      "Forte invito politico e morale riconosciuto dalla comunità internazionale.",
      "Risposte diverse nel mondo: alcuni Stati proseguirono, altri avviarono il percorso abolizionista.",
    ],
    Title: "Concetti chiave da ricordare",
    descrizione:
      "Le risoluzioni dell’Assemblea Generale ONU non sono giuridicamente vincolanti come i trattati, ma esercitano una forte pressione morale e diplomatica. Proprio questa gradualità ha permesso a diversi Paesi di fermare le esecuzioni nella pratica e avviare riforme legislative.",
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
                alt={`Immagine da aggiungere: ${sezione.title}`}
                className="image-placeholder--portrait"
              />
            </div>
            
          </DirButtonSqc>
        ))}
      </div>
    </section>
  );
}
