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
        TitleList: ["test", "test2"],
        IconList: (<svg color="rgb(5, 150, 105)" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>),
        listData: ["1", "2"],
        Icon: (<svg color="rgb(0 85 150)"xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check w-5 h-5" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>),
        Title: "test",
    },
    {
        TitleList: ["test"],
        IconList: (<svg color="rgb(251, 191, 36)" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-triangle-alert w-4 h-4 text-amber-600 shrink-0" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>),
        listData: ["2", "3", "4", "5"],
        Icon: (<svg color="rgb(251, 191, 36)" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-landmark w-5 h-5" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>),
        Title: "test",
    }
];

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
