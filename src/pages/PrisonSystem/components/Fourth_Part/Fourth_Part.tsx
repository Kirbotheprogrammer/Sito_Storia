import { useState } from "react";
import SecondButton from "@/components/shared/SequenceControls/SecondButton/SecondButton"
import DirButtonSqc from "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSequence";
import "@/pages/PrisonSystem/components/Fourth_Part/Fourth_Part.css"
import carcere from "@/assets/Sovraffollamento.jpg"
import sanità from "@/assets/Sanità.jpg"
import personale from "@/assets/Personale.jpg"
import first from "@/pages/PrisonSystem/content/Fourth_Part/4.txt?raw"
import second from "@/pages/PrisonSystem/content/Fourth_Part/5.txt?raw"
import third from "@/pages/PrisonSystem/content/Fourth_Part/6.txt?raw"

SecondButton

function Fourth_Part(){
    const[Active, setActive] = useState(1)
return(
    <>
    <div className="ButtonsContainers">
    <SecondButton onClick={()=>setActive(1)} real_id={Active} id_active={1} id={"01"} Title={"Sovraffollamento e condizioni materiali"} Description={<>Standard 4 m <sup>2</sup>, Antigone e CPT</>}/>
    <SecondButton onClick={()=>setActive(2)} real_id={Active} id_active={2} id={"02"} Title={"Salute mentale e suicidi"} Description={<>~10% diagnosi gravi, 1 su 5 autolesionismo</>}/>
    <SecondButton onClick={()=>setActive(3)} real_id={Active} id_active={3} id={"03"} Title={"Carenza di personale e rieducazione"} Description={<>Polizia Penitenziaria, educatori, lavoro</>}/>
    </div>
    <div>

    <DirButtonSqc 
    content={"Segnalazioni costanti di Associazione Antigone e CPT europeo.."} 
    content2={"Sotto i 4 m² minimi per detenuto con celle fatiscenti e carenze igieniche."} 
    Title1={"Osservatori indipendenti"} Title2={"Soglia violata"} 
    Title={"Sovraffollamento e mancato rispetto dei 4 m²"} 
    Active={Active} 
    ImgSrc={carcere} 
    RealNumber={1} 
    alt="Sovraffollamento e condizioni delle celle" >{first}
    </DirButtonSqc>
    
    <DirButtonSqc 
    content={"Quasi il 10% con diagnosi psichiatrica grave e 1 su 5 con atti autolesivi.."} 
    content2={"Oltre 80 casi nel 2025 e decine già nei primi mesi del 2026."} 
    Title1={"Disagio psichico diffuso"} 
    Title2={"Emergenza suicidi"} 
    Title={"Salute mentale, autolesionismo e suicidi in carcere"}
    Active={Active}
    ImgSrc={sanità} 
    RealNumber={2} 
    alt="Assistenza psicologica e sanitaria in istituto">
    {second}
    </DirButtonSqc>
    
    <DirButtonSqc 
    content={"Mancano sia agenti di Polizia Penitenziaria sia educatori e psicologi."} 
    content2={"Formazione e lavoro esterno accessibili soltanto a una minoranza."} 
    Title1={"Organici sotto pressione"} 
    Title2={"Reinserimento frenato"}
    Title={"Carenza di personale e accesso limitato al lavoro"}Active={Active} 
    ImgSrc={personale} RealNumber={3} 
    alt="Taglio di capelli all'aperto in un cortile">
        
    {third}
    </DirButtonSqc>
    </div>
    </>

)
}

export default Fourth_Part