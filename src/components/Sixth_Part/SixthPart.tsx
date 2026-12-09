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
        Title: "Ciao",
        TagData: ["Cancro", "cancro 2", "Cancro4"],
        Icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check w-4 h-4 text-amber-600 shrink-0" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>),

    },
    {
        Title: "Ciao",
        TagData: ["Cancro3", "cancro7"],
         Icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check w-4 h-4 text-amber-600 shrink-0" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>),

    }
];

export default function SixthPart(){
    return(
        <>
        <section className="Articles">
        
        <FirstPartDiv Title="Amnesty International">test</FirstPartDiv>
        <First />
        


        <Wrapper>
            <FirstPartDiv Title="Obiettivo e ambiti di impegno">test</FirstPartDiv>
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
        <FirstPartDiv Title="Tre principi cardine riguardanti i diritti umani">test</FirstPartDiv>
        <Second />
        </Wrapper>


        <Wrapper >
        <FirstPartDiv Title="Operazioni su tre fronti principali">test</FirstPartDiv>
        <Third />
        </Wrapper>
        </section>
        </>
    )
}