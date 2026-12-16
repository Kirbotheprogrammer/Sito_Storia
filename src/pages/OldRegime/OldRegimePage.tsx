import "@/pages/OldRegime/components/First.css"
import first from "@/pages/OldRegime/content/txt_files/intro.txt?raw"
import second from "@/pages/OldRegime/content/txt_files/secondPart.txt?raw"
import third from "@/pages/OldRegime/content/txt_files/ThirdPart.txt?raw"
import fourth from "@/pages/OldRegime/content/txt_files/FifthPart.txt?raw"
import Second_Part from "@/pages/OldRegime/components/Second_Part/Second_Part"
import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import First_Part from "@/pages/OldRegime/components/First_Part/First_Part"
import TablePyramid from "@/pages/OldRegime/components/Second_Part/table"
import Card_Object from "@/components/shared/data/ContentCard/Card-Object"
import FifthPart from "@/pages/OldRegime/components/FifthPart/FifthPart"
import SixthPart from "@/pages/OldRegime/components/SixthPart/SixthPart"
import SpanArticles from "@/components/shared/layout/ArticleSection/ArticleSection"
import Seventh from "@/pages/OldRegime/components/Seventh/Seventh"
import { TextContent } from '@/components/shared/text/TextContent/TextContent'
import Image from '@/components/shared/media/Image/Image'
import img from "../../assets/Nobiltàspadaetoga.png"

function First(){
return(
    <>
    <section className="Articles">
    <div>
    <FirstPartDiv Title="La giustizia nell’Antico Regime">
        <div className="FirstBeginWrapper">
        <TextContent content={first} />
        </div>
        <Image 
        img={img}
        alt="I tribunali e la giustizia nell’Antico Regime: Nobiltà di spada e di toga." />
    </FirstPartDiv>
    <div className="FirstSecondWrapper">
    
    <SpanArticles>
    <FirstPartDiv Title="1. Il particolarismo giuridico e la pluralità dei tribunali"><TextContent content={second} /></FirstPartDiv>
    </SpanArticles>

    <SpanArticles>
    <First_Part />
    </SpanArticles>

    <SpanArticles>
    <FirstPartDiv Title="2. La disuguaglianza davanti alla legge"><TextContent content={third} /></FirstPartDiv>
    <section className="PyramidGraph">
    <TablePyramid />
    <Second_Part />
    </section>
    </SpanArticles>

    <SpanArticles>
    <FirstPartDiv Title="3. Il processo inquisitorio e la tortura"><TextContent content={fourth} /></FirstPartDiv>
    </SpanArticles>

    <section className="FirstTortureCards">
        <Card_Object Title="Assenza di terzietà" Description=" Il giudice riuniva in sé le funzioni di investigatore, accusatore e organo giudicante, senza un soggetto terzo imparziale. " id={1} Id="I"></Card_Object>
        <Card_Object Title="Segretezza assoluta" Description=" L’imputato spesso non conosceva nemmeno i capi d’accusa né l’identità dei testimoni a carico, e raramente disponeva di un avvocato difensore. " id={2} Id="II"></Card_Object>
        <Card_Object Title="La «regina delle prove»" Description=" Il sistema delle prove legali richiedeva almeno due testimoni oculari concordi oppure la confessione dell’accusato per giungere alla condanna. " id={3} Id="III"></Card_Object>
    </section>

        <SpanArticles>
        <FifthPart />
        </SpanArticles>
        <SpanArticles>
        <FirstPartDiv Title="4. Lo «splendore dei supplizi» e la svolta dell’Illuminismo" />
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