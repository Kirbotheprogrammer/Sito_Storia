import { useState } from "react";
import SecondButton from "../../Fourth/Fourth_Part/SecondButton/SecondButton";
import DirButtonSqc from "../../Fourth/Fourth_Part/DirButtonSequence/DirButtonSequence";
import "../../Fourth/Fourth_Part/Fourth_Part.css"


SecondButton

function First_Part(){
    const[Active, setActive] = useState(1)
return(
    <>
    <div className="ButtonsContainers">
    <SecondButton onClick={()=>setActive(1)} real_id={Active} id_active={1} id={"01"} Title={"Giustizia Regia"} />
    <SecondButton onClick={()=>setActive(2)} real_id={Active} id_active={2} id={"02"} Title={"Giustizia Signorile"} />
    <SecondButton onClick={()=>setActive(3)} real_id={Active} id_active={3} id={"03"} Title={"Giustizia ecclesiastica"} />
    <SecondButton onClick={()=>setActive(4)} real_id={Active} id_active={4} id={"04"} Title={"Corporazioni e municipi"} />
    </div>
    <span style={{display: "inline-block", paddingTop: "50px"}}></span>
    <div>
    <DirButtonSqc content={"Parlamenti e corti supreme del sovrano"} content2={"Reati gravi, lesa maestà e interesse statale"} Title1={"ORGANO"} Title2={"AMBITO"} Title={"Giustizia regia: i tribunali del sovrano"} Active={Active} RealNumber={1} alt="Sovraffollamento e condizioni delle celle" >test2</DirButtonSqc>
    <DirButtonSqc content={"Nobiltà feudale e magistrati signorili"} content2={"Contadini e popolazioni residenti nel feudo"} Title1={"TITOLARE"} Title2={"SOGGETTO"} Title={"Giustizia signorile (o feudale)"}Active={Active} RealNumber={2} alt="Assistenza psicologica e sanitaria in istituto">Gioele</DirButtonSqc>
    <DirButtonSqc content={"Immunità del clero dai tribunali ordinari"} content2={"Eresia, dottrina, morale e disciplina sacra"} Title1={"PRIVILEGIO DEL FORO"} Title2={"COMPETENZA"}Title={"Giustizia ecclesiastica e tribunali dell’Inquisizione"}Active={Active} RealNumber={3} alt="Taglio di capelli all'aperto in un cortile">Test3</DirButtonSqc>
    <DirButtonSqc content={"Statuti comunali e regolamenti delle arti."} content2={"Controversie mercantili, contrattuali e cittadine"} Title1={"NATURA"} Title2={"FUNZIONE"}Title={"Carenza di personale e accesso limitato al lavoro"}Active={Active} RealNumber={4} alt="Taglio di capelli all'aperto in un cortile">Test3</DirButtonSqc>

    </div>
    </>

)
}

export default First_Part