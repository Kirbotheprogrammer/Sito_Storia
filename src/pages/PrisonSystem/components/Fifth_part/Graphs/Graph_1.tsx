import "@/pages/PrisonSystem/components/Fifth_part/Graphs/Graphs.css"
import "@/pages/PrisonSystem/components/Fifth_part/Graphs/Graph_Div"
import { useState } from "react";
import Graph_Div from "@/pages/PrisonSystem/components/Fifth_part/Graphs/Graph_Div";
function Graph(){
        const[id, setId] = useState(1);
return(
<>
        <section className="Graph-Wrapper">
            <div className="Graph-Buttons">
            <button
                type="button"
                className="Graph-Button"
                onClick={() => setId(1)}
                data-state={id === 1 ? 'active' : 'not-active'}
                aria-pressed={id === 1}
            ><b>Standard CPT</b></button>
            <button
                type="button"
                className="Graph-Button"
                onClick={() => setId(2)}
                data-state={id === 2 ? 'active' : 'not-active'}
                aria-pressed={id === 2}
            ><b>Reale Sovraffollato</b></button>
            </div>
            <Graph_Div selfId={1} IdGiven={id}/>
            <Graph_Div selfId={2} IdGiven={id}/>
        </section>

</>
)
}

export default Graph