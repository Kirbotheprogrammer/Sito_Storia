import { useState } from "react";
import Graduatoria from "@/components/shared/data/Graduatoria/Graduatoria";
import Icon from "@/components/shared/media/Icon/Icon";
import { FormattedText } from "@/components/shared/text/TextContent/TextContent";
import "@/components/shared/data/Comparisons/Comparision.css";

export interface VoteData {
  id: number;
  favorevoli: number;
  contrari: number;
  astenuti?: number;
  Title?: string;
  Description?: string;
  [key: string]: unknown;
}

export type VoteDataset = Record<string, VoteData>[];

interface ComparisionsProps {
  data: unknown;
  IdealTitle?: string;
  Anno?: string;
  Ente?: string;
}

const Values = (
  id = 0,
  year: string,
  favorevoli = 0,
  contrari = 0,
  astenuti = 0,
  Title = "",
  Description = ""
) => ({
  id,
  year,
  favorevoli,
  contrari,
  astenuti,
  Title,
  Description,
});

interface ShowButtonProps {
  id: number
  items: VoteDataset;
  setId: React.Dispatch<React.SetStateAction<number>>;
}

function ShowButton({ items, setId, id}: ShowButtonProps) {
  return (
    <>
      {items.map((entry, index) => {
        const yearKey = Object.keys(entry)[0];
        const btnId = entry[yearKey]?.id;
        return (
          <button
            className={btnId === id ? "active" : "not-active"}
            key={btnId ?? index}
            id={String(btnId)}
            onClick={() => setId(index)}
          >
            <b>{yearKey}</b>
          </button>
        );
      })}
    </>
  );
}



export default function Comparisions({
  data,
  IdealTitle,
  Anno,
  Ente,
}: ComparisionsProps) {
  const items = (data as VoteDataset) ?? [];
  const [id, setId] = useState(0);

  const year = id >= items.length || !items[id] ? "error" : Object.keys(items[id])[0];
  const current = year !== "error" ? items[id][year] : undefined;
    const valoriPerGraduatoria: number[] = current
    ? Object.entries(current)
        .filter(([chiave, valore]) => chiave !== "id" && typeof valore === "number")
        .map(([, valore]) => valore as number)
    : [];

  const single_data = current
    ? Values(
        current.id,
        year,
        current.favorevoli,
        current.contrari,
        current.astenuti,
        current.Title,
        current.Description
      )
    : "error";

  const year_to_show = typeof single_data !== "string" ? single_data.year : "error";
  const Title = typeof single_data !== "string" ? single_data.Title : "error";
  const Description = typeof single_data !== "string" ? single_data.Description : "error";

  const vociNumeriche = current
  ? Object.entries(current).filter(
      ([chiave, valore]) => chiave !== "id" && typeof valore === "number"
    ) as [string, number][]
  : [];
  
  return (
    <section className="ComparisionData">
      <div className="ComparisionHeader">
        <div>
        <div className="ComparisionHeaderTitle">
          <Icon name="trending-up" color="var(--color-accent)" />
          <h4>
            VOTAZIONE DELLA RISOLUZIONE {IdealTitle} ({Anno}) E CONFRONTO
          </h4>
          </div>
          <p>
            Esito del {Anno} e confronto con le risoluzioni {Ente} successive
          </p>
        </div>
        <div className="ComparisionButtons">
        <ShowButton items={items} setId={setId} id={id} />
        </div>
      </div>
    <section className="Votes">
      {vociNumeriche.map(([etichetta, valore]) => (
    <div className="VoteSection" id={etichetta}>
    <div>
    <p>
    VOTI {etichetta.toUpperCase()} 
    </p>
    <h1>
    {valore}
    </h1>
    </div>
    <div className="ActualVote">
    {renderIcona(etichetta)}
    </div>
    </div>
    ))}
    </section>
      <Graduatoria Data={valoriPerGraduatoria} />
      <div className="ComparisionDiv">
      <div className="TitleDivComparision">
        <Icon name="info" color="var(--color-accent)" />
        <p><b>{Title}:</b></p>
        <p><FormattedText content={Description} /></p>
      </div>
      
      
      </div>
    </section>
  );
}

function renderIcona(etichetta : string){
    if (etichetta === "favorevoli") 
    return(<Icon name="check" color="rgb(4 120 87)" className="vote-icon vote-icon--positive" />
    )
    else if(etichetta === "contrari") return(
      <Icon name="close" color="rgb(190 18 60)" className="vote-icon vote-icon--negative" />
    )
    else return(
    <Icon name="scale" color="rgb(146 64 14)" className="vote-icon vote-icon--other" />
    )
}
