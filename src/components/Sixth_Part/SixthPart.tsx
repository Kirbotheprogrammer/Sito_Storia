import Wrapper from "../Parts/First/ThirdPartWrapper/ThirdPartWrapper"
import FirstPartDiv from "../Parts/Fourth/First_Part/FirstPartDiv"
import First from "./First/first"
import Second from "./Second/Second"
import Third from "./Second/third"
import TagContainer from "../TagsContainer/TagsContainer"
import '../../App.css'
import "../Parts/First/First.css"
import "../TagsContainer/Container.css"
           

interface SezioneTag {
    Title: String;
    TagData: Array<String>
    Icon: ReactNode
}


const ICON_CARDS : SezioneTag[] = [
    {
        Title: "Diritti fondamentali da proteggere",
        TagData: ["Libertà", "Verità", "Giustizia", "Dignità"],
        Icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check w-4 h-4 text-amber-600 shrink-0" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>),

    },
    {
        Title: "E lotta contro",
        TagData: ["Tortura", "Pena di morte", "Detenzione arbitraria", "Discriminazioni", "Violenze di genere"],
         Icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check w-4 h-4 text-amber-600 shrink-0" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>),

    }
];

export default function SixthPart(){
    return(
        <>
        <section className="Articles">
        
        <FirstPartDiv Title="Amnesty International">Si tratta di un’organizzazione non governativa internazionale (ONG), e di un movimento globale fondato sull’adesione volontaria, impegnato nella promozione e nella difesa dei diritti umani in tutto il mondo.</FirstPartDiv>
        <First />
        
        


        <Wrapper>
            <FirstPartDiv Title="Obiettivo e ambiti di impegno">La missione di Amnesty International è quella di proteggere le persone ovunque vengano negate:</FirstPartDiv>
            <div className="GridLeoPart">
            {ICON_CARDS.map((value =>
            <div className="TagsHeader">
            <h3>{value.Title}</h3>
            <div className="TagsContainment">
            <TagContainer Icon={value.Icon} Tags={value.TagData} />
            </div>
            </div>
            ))}
            </div>

        </Wrapper>
        <Wrapper >
        <FirstPartDiv Title="Tre principi cardine riguardanti i diritti umani">Quindi, l’intero movimento si basa su tre principi cardine riguardanti i diritti umani:</FirstPartDiv>
        <Second />
        </Wrapper>


        <Wrapper >
        <FirstPartDiv Title="Operazioni su tre fronti principali">Il movimento conta oltre dieci milioni di attivisti e sostenitori in più di 150 paesi e agisce su tre fronti principali:</FirstPartDiv>
        <Third />
        </Wrapper>
        </section>
        </>
    )
}