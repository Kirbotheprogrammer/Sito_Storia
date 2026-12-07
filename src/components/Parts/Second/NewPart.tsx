import Wrapper from "../First/ThirdPartWrapper/ThirdPartWrapper"
import FirstPartDiv from "../Fourth/First_Part/FirstPartDiv"
import ClickCard from "../First/First_Part/Third_Part/ClickCard"
import { ReactNode, useState } from "react"
import Tag from "../../tag/tag"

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
        TagText: "Testo di tag",
        Description: "Testo di descrizione",
        FooterText: "Testo di Footer",
        Title: "Testo di Titolo",
        ideal_id: 1,
        single_id: 1,
    },
    {
        TagText: "Testo di tag",
        Description: "Testo di descrizione",
        FooterText: "Testo di Footer",
        Title: "Testo di Titolo",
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
