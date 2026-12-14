import "@/pages/PrisonSystem/components/Fifth_part/Graphs/Graphs.css"

interface Graph_DivProps{
    selfId: number,
    IdGiven: number,
}

function Graph_Div({selfId, IdGiven} : Graph_DivProps){
    return(
        <>
            <div className={`DivGraph-Wrapper ${selfId === IdGiven ? "active" : "not-active"}`}>
            <ul className={`SingleGraph-Wrapper ${IdGiven == 1 ? "simple" : "not-simple"}`}>
                <li><h1>{(IdGiven == 1 ? "4 m²" : "< 4 m²")}</h1></li>
                <li>Soglia minima europea per singolo detenuto</li>
            </ul>
            </div>

        </>
    )
}

export default Graph_Div