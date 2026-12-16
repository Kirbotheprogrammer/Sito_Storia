import type { ReactNode } from 'react'
import Icon from '@/components/shared/media/Icon/Icon'
import Wrapper from "@/components/shared/layout/ContentWrapper/ContentWrapper"
import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import First from "@/pages/Amnesty/components/First/first"
import Second from "@/pages/Amnesty/components/Second/Second"
import Third from "@/pages/Amnesty/components/Second/third"
import TagContainer from "@/components/shared/text/TagsContainer/TagsContainer"
import Image from "@/components/shared/media/Image/Image"
import "@/components/shared/text/TagsContainer/Container.css"
import "@/pages/Amnesty/components/SixthPart.css"
import amne from "../../../assets/amnestyedcivica.jpg"          
     


interface SezioneTag {
    Title: string;
    TagData: string[]
    Icon: ReactNode
}


const ICON_CARDS : SezioneTag[] = [
    {
        Title: "Diritti fondamentali da proteggere",
        TagData: ["Libertà", "Verità", "Giustizia", "Dignità"],
        Icon: <Icon name="check" />,

    },
    {
        Title: "E lotta contro",
        TagData: ["Tortura", "Pena di morte", "Violenze di genere", "Discriminazioni"],
         Icon: <Icon name="check" />,

    }
];

export default function SixthPart(){
    return(
        <>
        <section className="Articles">
        
        <FirstPartDiv Title="Amnesty International">Si tratta di un’organizzazione non governativa internazionale (ONG), e di un movimento globale fondato sull’adesione volontaria, impegnato nella promozione e nella difesa dei diritti umani in tutto il mondo.</FirstPartDiv>
        <Image 
        img={amne}
        alt="Attività di Amnesty International per i diritti umani"
        className="amnesty-intro-image" />
        <First />
        
        


        <Wrapper>
            <FirstPartDiv Title="Obiettivo e ambiti di impegno">La missione di Amnesty International è quella di proteggere le persone ovunque vengano negate:</FirstPartDiv>
            <div className="GridLeoPart">
            {ICON_CARDS.map((value =>
            <div className="TagsHeader" key={value.Title}>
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