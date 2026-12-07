import { useState } from "react";
import Graduatoria from "../Graduatoria/Graduatoria";
import "./Comparision.css";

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
          <svg color="blue" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-up w-4 h-4 text-[#005596]" aria-hidden="true"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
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
        <svg color="rgb(0 85 150)" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-info w-4 h-4 text-[#005596] shrink-0 mt-0.5" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
        <p><b>{Title}:</b></p>
        <p>{Description}</p>
      </div>
      
      
      </div>
    </section>
  );
}

function renderIcona(etichetta : string){
    if (etichetta === "favorevoli") 
    return(<svg id="favorevole" color="rgb(4 120 87)" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check w-6 h-6" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
    )
    else if(etichetta === "contrari") return(
      <svg id="contrario" color="rgb(190 18 60)" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-x w-6 h-6" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m15 9-6 6"></path><path d="m9 9 6 6"></path></svg>    
    )
    else return(
    <svg id="altro" color="rgb(146 64 14)" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-scale w-6 h-6" aria-hidden="true"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path><path d="M7 21h10"></path><path d="M12 3v18"></path><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"></path></svg>
    )
}
