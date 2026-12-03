import Graph from "./Graphs/Graph_1"
import "./Fifth.css"
import description from "./txtFiles/DescriptionWrapper-1.txt?raw"

function FifthWrapper(){
    return(
        <>
        <section className="FirstHeader" >
        <div className="Base-Wrapper">
        <h1>Standard minimo europeo!</h1>
        <div>
        <Graph />
        <p>{description}</p>
        </div>
        </div>
        </section>
        </>
    )
}

export default FifthWrapper