import Wrapper from "@/components/shared/layout/ContentWrapper/ContentWrapper"
import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import SecondButton from "@/components/shared/SequenceControls/SecondButton/SecondButton"
import DirButtonSqc from "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSequence"
import { useState } from "react"
import "@/pages/GiulioRegeni/components/Regeni.css"
interface Button{
    id: number
    id_string: string
    title: string
    description?: string
}

interface Sqc{
    text_footer1?: string
    text_footer2?: string
    title1?: string
    title2?: string
    img?: string
    id: number
    alt: string
    sqcTitle: string
}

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
]

const sqc : Sqc[] = [
    {
        text_footer1: "test",
        title1: "titolo",
        id: 1,
        alt: "alt",
        sqcTitle: "titologrande"
        
    },
    {
        text_footer1: "test",
        title1: "titolo",
        id: 2,
        alt: "alt",
        sqcTitle: "titologrande"
        
    },
    {
        text_footer1: "test",
        title1: "titolo",
        id: 3,
        alt: "alt",
        sqcTitle: "titologrande"
        
    },
    {
        text_footer1: "test",
        title1: "titolo",
        id: 4,
        alt: "alt",
        sqcTitle: "titologrande"
        
    },
    {
        text_footer1: "test",
        title1: "titolo",
        id: 5,
        alt: "alt",
        sqcTitle: "titologrande"
        
    },
]

export default function Second(){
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
                <DirButtonSqc content={value.text_footer1} content2={value.text_footer2} Title1={value.title1} Title2={value.title2} Title={value.sqcTitle} Active={Active} ImgSrc={value.img} RealNumber={value.id} alt={value.alt} />
            ))}
        </div>
        </div>
    
        </Wrapper>
        </>
    )
}