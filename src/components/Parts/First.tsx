import "./First/First.css"
import first from "./First/txt_files/intro.txt?raw"
import second from "./First/txt_files/secondPart.txt?raw"
import third from "./First/txt_files/ThirdPart.txt?raw"
import fourth from "./First/txt_files/FifthPart.txt?raw"
import Second_Part from "./First/Second_Part/Second_Part"
import FirstPartDiv from "./Fourth/First_Part/FirstPartDiv"
import First_Part from "./First/First_Part/First_Part"
import TablePyramid from "./First/Second_Part/table"
import Card_Object from "./Fourth/Second_Part/Card_Object/Card-Object"
import FifthPart from "./First/FifthPart/FifthPart"
import SixthPart from "./First/SixthPart/SixthPart"
import SpanArticles from "./First/Span/Span"
import Seventh from "./First/Seventh/Seventh"

function First(){
return(
    <>
    <section className="Articles">
    <div>
    <FirstPartDiv Title="La giustizia nell’Antico Regime">
        <div className="FirstBeginWrapper">
        <p>{first}</p>
        </div>
    </FirstPartDiv>
    <span style={{display: "inline-block", paddingTop: "100px"}}></span>
    <div className="FirstSecondWrapper">
    
    <SpanArticles>
    <FirstPartDiv Title="1. Il particolarismo giuridico e la pluralità dei tribunali"><div style={{textAlign: "left"}}>{second}</div></FirstPartDiv>
    </SpanArticles>

    <SpanArticles>
    <First_Part />
    </SpanArticles>

    <SpanArticles>
    <FirstPartDiv Title="2. La disuguaglianza davanti alla legge"><div style={{textAlign: "left"}}>{third}</div></FirstPartDiv>
    <section className="PyramidGraph">
    <TablePyramid />
    <Second_Part />
    </section>
    </SpanArticles>

    <SpanArticles>
    <FirstPartDiv Title="3. Il processo inquisitorio e la tortura"><div style={{textAlign: "left"}}>{fourth}</div></FirstPartDiv>
    </SpanArticles>

    <section style={{display: "flex", gap: "50px", justifySelf: "center"}}>
        <Card_Object Title="Assenza di terzietà" Description=" Il giudice riuniva in sé le funzioni di investigatore, accusatore e organo giudicante, senza un soggetto terzo imparziale. " id={1} Id="I"></Card_Object>
        <Card_Object Title="Segretezza assoluta" Description=" L’imputato spesso non conosceva nemmeno i capi d’accusa né l’identità dei testimoni a carico, e raramente disponeva di un avvocato difensore. " id={2} Id="II"></Card_Object>
        <Card_Object Title="La «regina delle prove»" Description=" Il sistema delle prove legali richiedeva almeno due testimoni oculari concordi oppure la confessione dell’accusato per giungere alla condanna. " id={3} Id="III"></Card_Object>
    </section>

        <SpanArticles>
        <FifthPart />
        </SpanArticles>
        <SpanArticles>
        <FirstPartDiv Title="4. Lo «splendore dei supplizi» e la svolta dell’Illuminismo"><div style={{textAlign: "left"}}></div></FirstPartDiv>
        <SixthPart />
        </SpanArticles>
        <SpanArticles>
        <Seventh />
        </SpanArticles>

    </div>
    </div>
    </section>
    </>
)
}

export default First