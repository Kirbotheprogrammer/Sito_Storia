import Graph from "@/pages/PrisonSystem/components/Fifth_part/Graphs/Graph_1"
import "@/pages/PrisonSystem/components/Fifth_part/Fifth.css"
import description from "@/pages/PrisonSystem/content/Fifth_part/txtFiles/DescriptionWrapper-1.txt?raw"
import { FormattedText } from "@/components/shared/text/TextContent/TextContent"

function FifthWrapper(){
    return(
        <>
        <section className="FirstHeader" >
        <div className="Base-Wrapper">
        <h2>Standard minimo europeo!</h2>
        <div>
        <Graph />
        <p><FormattedText content={description} /></p>
        </div>
        </div>
        </section>
        </>
    )
}

export default FifthWrapper