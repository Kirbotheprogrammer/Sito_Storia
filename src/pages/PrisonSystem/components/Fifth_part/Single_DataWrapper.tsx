import SingleLineData from "@/pages/PrisonSystem/components/Fifth_part/SingleLineData"

function Single_DataWrapper(){
    return(
        <>
        <section className="FirstHeader" >
        <div className="Base-Wrapper">
        <h2>Impatto sul reinserimento sociale!</h2>
        <SingleLineData article="FATTORE 1: Sicurezza" title="Carenza di Polizia Penitenziaria" color="black">Organici insufficienti nella gestione quotidiana degli istituti.</SingleLineData>
        <SingleLineData article="FATTORE 2: Area Trattamentale" title="Scarsità di educatori e psicologi" color="red">Ridotta capacità di seguire i percorsi individuali e il disagio psichico.</SingleLineData>
        <SingleLineData article="FATTORE 3: Art. 27 Cost." title="Accesso limitato a una minoranza" color="red">Corsi di formazione e lavoro (specie esterno) restano accessibili a pochi.</SingleLineData>
        </div>
        </section>
        </>
    )
}

export default Single_DataWrapper