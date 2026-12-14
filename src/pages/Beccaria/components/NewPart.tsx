import Wrapper from "@/components/shared/layout/ContentWrapper/ContentWrapper"
import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import ClickCard from "@/components/shared/data/InteractiveCard/ClickCard"
import { ReactNode, useState } from "react"
import Tag from "@/components/shared/text/Tag/tag"

interface BeccariaProps{
    TagText: string,
    Description: string
    FooterText: string
    Title: string
    ideal_id: number;
    single_id: number;
    list?: ReactNode
}

const BeccariaData : BeccariaProps[] = [
    {
        TagText: "30 Novembre 1786 • Granducato di Toscana",
        Description: "Le idee di Beccaria ebbero una straordinaria diffusione in tutta Europa e portarono a una svolta concreta nel Granducato di Toscana. Il 30 novembre 1786 il granduca Pietro Leopoldo promulgò la Riforma Leopoldina, che abolì ufficialmente sia la pena di morte sia la tortura. Grazie a questo provvedimento, la Toscana divenne il primo Stato moderno al mondo ad abolire la pena di morte dal proprio ordinamento giuridico.",
        FooterText: "Un primato storico nato direttamente dal dialogo con il pensiero illuminista italiano.",
        Title: "La Riforma Leopoldina: il primo Stato abolizionista",
        ideal_id: 1,
        single_id: 1,
    },
    {
        TagText: "Costituzione della Repubblica Italiana",
        Description: "Molti dei principi elaborati da Beccaria nel Settecento sono oggi pilastri fondamentali dell'articolo 27 della nostra Costituzione. L'ordinamento stabilisce infatti che la responsabilità penale è personale e che l'imputato non è considerato colpevole fino alla condanna definitiva. Inoltre, le pene non possono essere contrarie al senso di umanità e devono tendere alla rieducazione del condannato, sancendo infine che la pena di morte non è ammessa.",
        FooterText: "Oggi la pena non è più vendetta, ma uno strumento per permettere al condannato di comprendere i propri errori e reinserirsi nella società.",
        Title: "Il legame con l'Articolo 27 della Costituzione",
        ideal_id: 2,
        single_id: 2
    }
]

export default function NewPart(){
    const[id, setId] = useState(1)
    return(
        <>
        <FirstPartDiv Title="L'eredità storica di Cesare Beccaria"></FirstPartDiv>
        <div className="Card-Section">
            {BeccariaData.map((value =>
                <ClickCard Tag={<Tag >{value.TagText}</Tag>} Desc={value.Description} Footer={value.FooterText} Title={value.Title} id={id} ideal_id={value.ideal_id} onClick={() => setId(value.single_id)}/>
            ))}
        </div>
        </>
    )
}    
