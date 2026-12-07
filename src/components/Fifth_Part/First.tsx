import { useState } from "react";
import SecondButton from "../Parts/Fourth/Fourth_Part/SecondButton/SecondButton";
import DirButtonSqc from "../Parts/Fourth/Fourth_Part/DirButtonSequence/DirButtonSequence";
import Footer from "../Footer/Footer";
import List from "../List/List";
import "../Parts/Fourth/Fourth_Part/Fourth_Part.css";
import "./First.css";
import Card_Object from "../Parts/Fourth/Second_Part/Card_Object/Card-Object";
import Wrapper from "../Parts/First/ThirdPartWrapper/ThirdPartWrapper";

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
}

const SEZIONI_DATA: SezioneItem[] = [
  {
    id: 1,
    numeroLabel: "01",
    title: "Il ruolo dell'Italia e i diritti umani",
    tags: ["18 Dicembre 2007 • Risoluzione 62/149"],
    footerText: "test",
    footerColor: "blue",
    Title: "test",
    listData: [
        "test1", "test2", "test3"
    ],
    descrizione: "test",
  },
  {
    id: 2,
    numeroLabel: "02",
    title: "Diritto alla vita ed errori giudiziari",
    tags: ["18 Dicembre 2007 • Risoluzione 62/149"],
    footerText: "test",
    footerColor: "blue",
    listData: ["test1", "test2", "test3"],
    Title: "test",
    descrizione: "test",
  },
  {
    id: 3,
    numeroLabel: "03",
    title: "Riduzione dell'uso e processi giusti",
    tags: ["18 Dicembre 2007 • Risoluzione 62/149"],
    footerText: "test",
    footerColor: "blue",
    listData: ["test1", "test2", "test3"],
    Title: "string",
    descrizione: "test",
  },
  {
    id: 4,
    numeroLabel: "04",
    title: "Valore politico e non obbligo immediato",
    tags: ["18 Dicembre 2007 • Risoluzione 62/149"],
    footerText: "test",
    footerColor: "blue",
    listData: ["test1", "test2", "test3"],
    Title: "string",
    descrizione: "test",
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
    </section>
  );
}
