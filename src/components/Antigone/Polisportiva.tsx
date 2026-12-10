import Tag from "../tag/tag";

interface SquadraItem {
  Title: string;
  Desc: string;
}

const DATA_POLI = {
    Title: "cancro",
    Desc: "Desc",
    Sottotitolo: "Chi gioca?",
    Content: "I disabili !!! (Leo modifica)",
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
    Desc: "Integrazione e tornei nazionali",
  },
  {
    Title: "Atletica leggera",
    Desc: "Corsa e preparazione atletica",
  },
];

export default function Polisportiva() {
  return (
    <section className="PoliCard">
      <div className="PoliHeader">
        <Tag>Polisportiva Inclusiva</Tag>
        <h1>{DATA_POLI.Title}</h1>
        <p className="PoliIntro">
            {DATA_POLI.Desc}
        </p>
      </div>

      <hr style={{width: "100%"}} />

      <div className="PolisportivaDesc">
        <h5>{DATA_POLI.Sottotitolo}</h5>
        <p>
            {DATA_POLI.Content}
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
