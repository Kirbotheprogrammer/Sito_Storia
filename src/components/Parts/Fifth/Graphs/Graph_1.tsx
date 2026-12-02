import "./Graphs.css"
import "./Graph_Div"
import { useState } from "react";
import Graph_Div from "./Graph_Div";
function Graph(){
        const[id, setId] = useState(1);
return(
<>
        <section className="Graph-Wrapper">
            <div className="Graph-Buttons">
            <button className="Graph-Button useless" onClick={() => setId(1)} id={(id === 1) ? "active" : "not-active"}><b>Standard CPT</b></button>
            <button className="Graph-Button usefull" onClick={() => setId(2)} id={(id === 2) ? "active" : "not-active"}><b>Reale Sovraffollato</b></button>
            </div>
            <Graph_Div selfId={1} IdGiven={id}/>
            <Graph_Div selfId={2} IdGiven={id}/>
        </section>

</>
)
}

export default Graph