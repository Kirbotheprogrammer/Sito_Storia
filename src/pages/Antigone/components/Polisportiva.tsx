import Tag from "@/components/shared/text/Tag/tag";
import { FormattedText } from "@/components/shared/text/TextContent/TextContent";

interface SquadraItem {
  Title: string;
  Desc: string;
}

const DATA_POLI = {
    Title: "Atletico Diritti",
    Desc: "Atletico Diritti è una polisportiva promossa da Antigone e dall'Associazione Progetto Diritti con il sostegno dell'Università Roma Tre.",
    Sottotitolo: "Chi gioca?",
    Content: "Nelle squadre di Atletico Diritti giocano insieme persone migranti, persone detenute, ex detenuti e studenti universitari di Roma Tre.",
}

const DATA_SQUADRE: SquadraItem[] = [
  {
    Title: "Calcio a 11 e Calcio a 5",
    Desc: "Squadre maschili e femminili",
  },
  {
    Title: "Basket",
    Desc: "Campionati amatoriali e inclusivi",
  },
  {
    Title: "Pallavolo",
    Desc: "Squadra mista",
  },
  {
    Title: "Cricket",
    Desc: "Integrazione e tornei nazionali ",
  },
  {
    Title: "Atletica leggera",
    Desc: "Corsa e preparazione atletica",
  },
];

export default function Polisportiva() {
  return (
    <section className="PoliCard">
      <header className="PoliHeader">
        <Tag>Polisportiva Inclusiva</Tag>
        <h2>{DATA_POLI.Title}</h2>
        <p className="PoliIntro">
            <FormattedText content={DATA_POLI.Desc} />
        </p>
      </header>

      <hr />

      <div className="PolisportivaDesc">
        <h5>{DATA_POLI.Sottotitolo}</h5>
        <p>
            <FormattedText content={DATA_POLI.Content} />
        </p>
      </div>

      <div className="InsiemeSquadre">
        <h3>Le 5 squadre</h3>
        <div className="ListaSquadre">
          {DATA_SQUADRE.map((value, index) => (
            <div className="Squadra" key={index}>
              <span className="SquadraTitle">{value.Title}</span>
              <span className="SquadraDesc">{value.Desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
