import Wrapper from "@/components/shared/layout/ContentWrapper/ContentWrapper"
import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import SecondButton from "@/components/shared/SequenceControls/SecondButton/SecondButton"
import DirButtonSqc from "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSequence"
import { useState } from "react"
import "@/pages/GiulioRegeni/components/Regeni.css"
import percosse from "../../../assets/percosse.jpg"
import fratture from "../../../assets/fratture.jpg"
import bruciature from "../../../assets/ustioni.jpg"
import ferite from "../../../assets/ferita.jpg"
import violenza from "../../../assets/violenzaprolungata.jpg"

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
        title: "Fratture ossee e dentali",
    },
    {
        id: 3,
        id_string: "Riscontro 3",
        title: "Bruciature (anche da sigarette)",
    },
    {
        id: 4,
        id_string: "Riscontro 4",
        title: "Ferite da oggetti",
    },
    {
        id: 5,
        id_string: "Riscontro 5",
        title: "Violenze prolungate nel tempo",
    },
]

const sqc : Sqc[] = [
    {
        text_footer1: "Gli esami medico-legali e le autopsie hanno evidenziato segni diffusi di percosse ripetute in diverse parti del corpo, compatibili con violenze protratte durante i circa sette giorni di prigionia ricostruiti dalla Procura italiana.",
        title1: "",
        id: 1,
        img: percosse,
        alt: "Percosse ripetute",
        sqcTitle: "Percosse ripetute"
        
    },
    {
        text_footer1: "Dalle autopsie sono emerse numerose lesioni, tra cui oltre venti fratture tra ossa e denti, segno dell’intensità e della sistematicità delle torture subite prima della morte.",
        title1: "",
        id: 2,
        img: fratture,
        alt: "Fratture",
        sqcTitle: "Fratture ossee e dentali"
        
    },
    {
        text_footer1: "I medici legali hanno riscontrato sul corpo diverse bruciature, comprese lesioni termiche puntiformi attribuite a sigarette inflitte durante la prigionia.",
        title1: "",
        id: 3,
        img: bruciature,
        alt: "Ustioni",
        sqcTitle: "Bruciature (anche da sigarette)"
        
    },
    {
        text_footer1: "Tra le violenze ricostruite dagli accertamenti autoptici figurano ferite e lesioni provocate dall’uso di oggetti contundenti o lesivi durante i sette giorni di sequestro.",
        title1: "",
        id: 4,
        img: ferite,
        alt: "Ferite",
        sqcTitle: "Ferite da oggetti"
        
    },
    {
        text_footer1: "Secondo le ricostruzioni della Procura italiana, Giulio sarebbe stato sottoposto a violenze per circa sette giorni, durante il periodo della sua prigionia, lasciando segni evidenti di sevizie prolungate nel tempo.",
        title1: "",
        id: 5,
        img: violenza,
        alt: "Tortura prolungata",
        sqcTitle: "Violenze prolungate nel tempo"
        
    },
]

export default function Second(){
    const[Active, setActive] = useState(1)
    return(
        <>
        <Wrapper>
        <FirstPartDiv Title="Le torture durante i sette giorni di prigionia"></FirstPartDiv>
        <div className="HeaderRegeni">
            <h4>Gli esami medico-legali mostrarono che Giulio era stato sottoposto a torture molto gravi. Dalle autopsie emersero numerose lesioni, oltre venti fratture tra ossa e denti, bruciature e segni di percosse ripetute. Secondo le ricostruzioni della Procura italiana, sarebbe stato sottoposto a violenze per circa sette giorni, durante il periodo della sua prigionia.</h4>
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