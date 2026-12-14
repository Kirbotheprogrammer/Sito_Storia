import Wrapper from "@/components/shared/layout/ContentWrapper/ContentWrapper"
import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import SecondButton from "@/components/shared/SequenceControls/SecondButton/SecondButton"
import DirButtonSqc from "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSequence"
import { useState } from "react"
import "@/pages/GiulioRegeni/components/Regeni.css"
import TaggerDiv from "@/components/shared/text/TaggerDiv/TaggerDiv"
import LilCards from "@/components/shared/data/LilCards/LilCards"
interface Button{
    id: number
    id_string: string
    title: string
    description?: string
}

interface Sqc{
    tag: string[]
    title?: string
    desc?: string
    id: number
    infoboxTitle?: string
    infoboxDesc?: string[]
}

interface lilcards{
    Title: string
    desc: string
}

const cardsdata: lilcards[] = [
    {
       Title: "ciao",
       desc: "ciao" 
    },{
       Title: "ciao",
       desc: "ciao" 
    },{
       Title: "ciao",
       desc: "ciao" 
    },
]

const button : Button[] = [
    {
        id: 1,
        id_string: "Riscontro 1",
        title: "Percosse ripetute",
    },
    {
        id: 2,
        id_string: "Riscontro 2",
        title: "Percosse ripetute",
    },
    {
        id: 3,
        id_string: "Riscontro 3",
        title: "Percosse ripetute",
    },
    {
        id: 4,
        id_string: "Riscontro 4",
        title: "Percosse ripetute",
    },
    {
        id: 5,
        id_string: "Riscontro 5",
        title: "Percosse ripetute",
    },
        {
        id: 6,
        id_string: "Riscontro 6",
        title: "Percosse ripetute",
    },
]

const sqc : Sqc[] = [
    {
        tag: ["string", "String2"],
        title: "string",
        desc: "string",
        id: 1,
        infoboxTitle: "test",
        infoboxDesc: ["string1", "string2", "string3"]
    },
    {
        tag: ["string"],
        title: "string",
        desc: "string",
        id: 2,
        infoboxTitle: "test",
        infoboxDesc: ["string1", "string2", "string3"]
    },
    {
        tag: ["string"],
        title: "string",
        desc: "string",
        id: 3,
        infoboxTitle: "test",
        infoboxDesc: ["string1", "string2", "string3"]
    },
    {
        tag: ["string"],
        title: "string",
        desc: "string",
        id: 4,
        infoboxTitle: "test",
        infoboxDesc: ["string1", "string2", "string3"]
    },
    {
        tag: ["string"],
        title: "string",
        desc: "Giulio Regeni, giovane ricercatore italiano nato nel 1988 a Trieste e specializzato in studi politici ed economici all’Università di Cambridge (Inghilterra), nel 2015 si trovava al Cairo, in Egitto, per svolgere una ricerca sui sindacati dei venditori ambulanti.",
        id: 5,
        infoboxTitle: "test",
        infoboxDesc: ["string1", "string2", "string3string3string3string3string3string3string3string3string3string3string3string3"]
    },
        {
        tag: ["string"],
        title: "string",
        desc: "string",
        id: 6
    },
]

export default function Third(){
    const[Active, setActive] = useState(1)
    return(
        <>
        <Wrapper>
        <FirstPartDiv Title="Test"></FirstPartDiv>
        <div className="HeaderRegeni">
            <h4>test</h4>
            <div className="ButtonsContainersVertical">
            {button.map((value =>
                <SecondButton onClick={()=>setActive(value.id)} real_id={Active} id_active={value.id} id={value.id_string} Title={value.title} Description={value.description}/>
            ))}
        </div>
        <div>
            {sqc.map((value =>
                 <TaggerDiv InfoboxTitle={value.infoboxTitle} InfoboxDetails={value.infoboxDesc} tag={value.tag} id={value.id} real_id={Active} desc={value.desc} title={value.title} />
            ))}


        </div>
        <div className="LilCards-Container">
            {cardsdata.map((value =>
            <LilCards Title={value.Title} Desc={value.desc} />
            ))}
        </div>
        </div>
    
        </Wrapper>
        </>
    )
}