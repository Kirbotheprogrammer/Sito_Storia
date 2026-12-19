import SeventhPart from "./components/WorldMap"
import './DeathPenaltyWorldPage.css'
import first from "@/pages/DeathPenaltyWorld/content/DeathPenaltyWorldContent/Txt_Files/1.txt?raw"
import second from "@/pages/DeathPenaltyWorld/content/DeathPenaltyWorldContent/Txt_Files/2.txt?raw"
import third from "@/pages/DeathPenaltyWorld/content/DeathPenaltyWorldContent/Txt_Files/3.txt?raw"
import fourth from "@/pages/DeathPenaltyWorld/content/DeathPenaltyWorldContent/Txt_Files/4.txt?raw"
import fifth from "@/pages/DeathPenaltyWorld/content/DeathPenaltyWorldContent/Txt_Files/5.txt?raw"
import sixth from "@/pages/DeathPenaltyWorld/content/DeathPenaltyWorldContent/Txt_Files/6.txt?raw"
import seventh from "@/pages/DeathPenaltyWorld/content/DeathPenaltyWorldContent/Txt_Files/7.txt?raw"
import eighth from "@/pages/DeathPenaltyWorld/content/DeathPenaltyWorldContent/Txt_Files/8.txt?raw"
import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import Wrapper from "@/components/shared/layout/ContentWrapper/ContentWrapper"
import Card_Object from "@/components/shared/data/ContentCard/Card-Object"
import FourthPart from "@/pages/DeathPenaltyWorld/components/DeathPenaltyWorldContent/Fourth/FourthPart"
import Footer from "@/components/shared/layout/Footer/Footer"
import { FormattedText } from "@/components/shared/text/TextContent/TextContent"
import { TextContent } from '@/components/shared/text/TextContent/TextContent'
import SectionHeader from '@/components/shared/layout/SectionHeader/SectionHeader'
import Image from '@/components/shared/media/Image/Image'
import notodp from "../../assets/notodp.png"

function Seventh_Real(){
return(
<>
<section className="Articles">
<SectionHeader title="La pena di morte nel mondo" level={2} />
    <Wrapper>
    <div className="SeventhPanelContent">
        <h2>Che cosa è la pena di morte?</h2>
        <TextContent content={fourth} />
    </div>
</Wrapper>
<div>
<div className="SeventhPanelContent">
<FirstPartDiv Title="I Paesi in cui è ancora in vigore">
<TextContent content={first} />
</FirstPartDiv>
</div>


<div className="WorldMapWrapper">
    <SeventhPart />
</div>
<Image
img={notodp}
alt="Abolizione della pena di morte nel mondo"
className="death-penalty-world-image" />
</div>

    <section className="SeventhDataGrid">
    <div className="SeventhPanel">
    <FirstPartDiv Title="Legislazione vs applicazione reale e moratorie">
    <TextContent content={second} />
    </FirstPartDiv>
    </div>
    <div className="SeventhPanel">
    <FirstPartDiv Title="Solo reati militari o in tempo di guerra">
    <TextContent content={third} />
    </FirstPartDiv>
    </div>
    </section>

    <Wrapper>
        <FirstPartDiv Title="Il numero delle esecuzioni nel mondo">
        <p><FormattedText content="Secondo il rapporto di Amnesty International pubblicato il 18 maggio 2026 e relativo al 2025:" /></p>
        <div className="Card-Wrapper">
        <Card_Object Id="2.707+" Description="Almeno 2.707 persone sono state giustiziate in 17 Paesi."></Card_Object>
        <Card_Object Id="2.334+" Description="Almeno 2.334 nuove condanne a morte sono state registrate in 48 Paesi."></Card_Object>
        <Card_Object Id="25.508+" Description="Alla fine del 2025, almeno 25.508 persone risultavano condannate a morte in tutto il mondo."></Card_Object>
        </div>
        </FirstPartDiv>
    </Wrapper>
    <Wrapper>
        <FirstPartDiv Title="La situazione nei diversi continenti">
        <p><FormattedText content="La pena di morte non è distribuita in modo uniforme nel mondo." /></p>
        <FourthPart />
        </FirstPartDiv>

    </Wrapper>

    <Wrapper>
        <FirstPartDiv Title="Il diritto internazionale">
            <TextContent content={fifth} />
            <h2>Garanzie previste dal diritto internazionale</h2>
        <ul className="InternationalGuarantees">
        <li>
            <span>1</span>
            <span>Non si può condannare a morte una persona per un reato commesso quando aveva meno di 18 anni.</span>
        </li>
        <li>
            <span>2</span>
            <span>Non si possono eseguire condanne a morte su donne incinte.</span>
        </li>
        <li>
            <span>3</span>
            <span>Le persone condannate hanno il diritto di chiedere la grazia o la commutazione della pena, cioè la sostituzione con una punizione meno grave.</span>
        </li>
        </ul>        
    <Footer color="rgb(122 46 58)" title="Violazioni segnalate nel 2025">{sixth}</Footer>
        </FirstPartDiv>
    </Wrapper>

    <Wrapper>
        <FirstPartDiv Title="Argomenti a favore e contrari">
        <p className="SeventhIntro"><FormattedText content="La pena di morte è un argomento molto discusso e presenta opinioni differenti." /></p>
        <div className="Card-Wrapper" id="increase">
        <Card_Object Id="Chi è a favore" Description={seventh}></Card_Object>
        <Card_Object Id="Chi è contrario" Description={eighth}></Card_Object>
        </div>
        </FirstPartDiv>
    </Wrapper>
</section>

</>
)

}    

export default Seventh_Real