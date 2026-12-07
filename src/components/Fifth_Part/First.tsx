import { ReactNode, useState } from "react";
import SecondButton from "../Parts/Fourth/Fourth_Part/SecondButton/SecondButton";
import DirButtonSqc from "../Parts/Fourth/Fourth_Part/DirButtonSequence/DirButtonSequence";
import Footer from "../Footer/Footer";
import List from "../List/List";
import "../Parts/Fourth/Fourth_Part/Fourth_Part.css";
import "./First.css";
import Card_Object from "../Parts/Fourth/Second_Part/Card_Object/Card-Object";
import Wrapper from "../Parts/First/ThirdPartWrapper/ThirdPartWrapper";
import FirstPartDiv from "../Parts/Fourth/First_Part/FirstPartDiv";
import SpanArticles from "../../components/Parts/First/Span/Span"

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
        IconList: (<svg color="rgb(5, 150, 105)" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>),
        listData: ["Invitava gli Stati a fermare le esecuzioni capitali con l'obiettivo di arrivare all'abolizione definitiva della pena di morte.", "Mirava a proteggere la vita umana ed evitare soprattutto errori giudiziari irreparabili ai danni di persone innocenti.", "Chiedeva ai governi di limitare progressivamente il ricorso alla pena di morte nei propri ordinamenti.", "Sollecitava il pieno rispetto delle regole del giusto processo e dei diritti fondamentali degli imputati."],
        Icon: (<svg color="rgb(0 85 150)"xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check w-5 h-5" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>),
        Title: "Cosa chiedeva l'ONU",
    },
    {
        TitleList: ["Nessun obbligo giuridico immediato", "Alcuni Stati continuarono ad applicarla", "Altri Stati avviarono un percorso di abolizione", "Crescita costante del consenso nel tempo"],
        IconList: (<svg color="rgb(251, 191, 36)" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-triangle-alert w-4 h-4 text-amber-600 shrink-0" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>),
        listData: ["La risoluzione 62/149 non obbligava i Paesi ad abolire subito la pena di morte, ma costituiva un autorevole invito internazionale.", "I Paesi contrari (54 nel voto del 2007) mantennero la pena capitale nelle proprie leggi e continuarono a eseguire condanne.", "Diversi governi accolsero l’invito sospendendo di fatto le esecuzioni e iniziando riforme verso l’abolizione definitiva.", "Nelle votazioni successive (dal 2007 fino al 2024) il numero dei Paesi favorevoli è salito da 104 a 130."],
        Icon: (<svg color="rgb(251, 191, 36)" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-landmark w-5 h-5" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>),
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
    footerColor: "blue",
    Title: "Concetti chiave da ricordare",
    listData: [
        "Approvazione ufficiale della Risoluzione 62/149 il 18 dicembre 2007.", "Esito del voto: 104 favorevoli, 54 contrari e 29 astensioni.", "Sostegno diretto dell'Italia per chiedere agli Stati la sospensione delle esecuzioni."
    ],
    descrizione: "L'approvazione all'Assemblea Generale delle Nazioni Unite rappresentò un passaggio storico perché portò la questione della pena capitale sul piano universale dei diritti umani. L'Italia, insieme ai partner europei e a una coalizione interregionale, svolse un ruolo diplomatico di primo piano per ottenere la maggioranza dei voti.",
  },
  {
    id: 2,
    numeroLabel: "02",
    title: "Diritto alla vita ed errori giudiziari",
    tags: ["Obiettivo Umanitario"],
    footerText: "L'obiettivo principale era tutelare il diritto alla vita e la dignità umana, evitando soprattutto errori giudiziari che potrebbero portare alla morte di persone innocenti.",
    footerColor: "blue",
    listData: ["Tutela primaria del diritto fondamentale alla vita e della dignità umana.", "Prevenzione del rischio irreversibile di giustiziare persone innocenti.", "Riconoscimento della fallibilità di ogni sistema giudiziario umano."],
    Title: "Concetti chiave da ricordare",
    descrizione: "A differenza di qualsiasi altra sanzione detentiva, la pena di morte è irreversibile: se dopo un processo emerge una prova nuova o un errore giudiziario, non è più possibile rimediare. Per questo le Nazioni Unite hanno posto la salvaguardia della vita e della dignità della persona al centro della moratoria.",
  },
  {
    id: 3,
    numeroLabel: "03",
    title: "Riduzione dell'uso e processi giusti",
    tags: ["Garanzie Legali"],
    footerText: "L'ONU invitava inoltre i governi a ridurre l'utilizzo della pena capitale e a garantire processi giusti.",
    footerColor: "blue",
    listData: ["Progressiva riduzione dei reati per cui è prevista la pena capitale.", "Garanzia di processi equi, trasparenti e con pieno diritto alla difesa.", "Rispetto degli standard internazionali sui diritti civili e politici."],
    Title: "Concetti chiave da ricordare",
    descrizione: "In attesa della completa abolizione, la risoluzione sollecitava gli Stati mantenitori a restringere al massimo l’applicazione della pena capitale, rispettando scrupolosamente il diritto alla difesa, l’imparzialità dei tribunali e tutte le garanzie del giusto processo.",
  },
  {
    id: 4,
    numeroLabel: "04",
    title: "Valore politico e non obbligo immediato",
    tags: ["Effetti sugli Stati"],
    footerText: "La risoluzione non obbligava i Paesi ad abolire immediatamente la pena di morte, ma rappresentava un importante invito internazionale. Infatti, alcuni Stati continuarono a utilizzarla, mentre altri iniziarono un percorso verso la sua abolizione.",
    footerColor: "blue",
    listData: ["Nessun obbligo giuridico immediato di cancellare la pena capitale dai codici.", "Forte invito politico e morale riconosciuto dalla comunità internazionale.", "Risposte diverse nel mondo: alcuni Stati proseguirono, altri avviarono il percorso abolizionista."],
    Title: "Concetti chiave da ricordare",
    descrizione: "Le risoluzioni dell’Assemblea Generale ONU non sono giuridicamente vincolanti come i trattati, ma esercitano una forte pressione morale e diplomatica. Proprio questa gradualità ha permesso a diversi Paesi di fermare le esecuzioni nella pratica e avviare riforme legislative.",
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

      <div className="SectionsWrapper" style={{ paddingTop: "50px" }}>
        {SEZIONI_DATA.map((sezione) => (
          <DirButtonSqc
            key={sezione.id}
            Title={sezione.title}
            Active={active}
            RealNumber={sezione.id}
            tag={sezione.tags}
          >
            <div className="ContentHeader">
              <div className="ContentFooter">
                <Footer color={sezione.footerColor ?? "blue"}>
                  {sezione.footerText}
                </Footer>
              </div>
              <List data={sezione.listData} Title={sezione.Title} />
            </div>
            <p>{sezione.descrizione}</p>
          </DirButtonSqc>
        ))}
      </div>
    <SpanArticles>

          <Wrapper>
        <FirstPartDiv Title="Argomenti a favore e contrari">
        <p style={{fontSize: "20px"}}>La pena di morte è un argomento molto discusso e presenta opinioni differenti.</p>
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
