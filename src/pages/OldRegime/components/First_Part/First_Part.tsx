import { useState } from "react";
import SecondButton from "@/components/shared/SequenceControls/SecondButton/SecondButton";
import DirButtonSqc from "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSequence";
import "@/pages/PrisonSystem/components/Fourth_Part/Fourth_Part.css"
import regio from "@/assets/Regio.jpg"
import feudo from "@/assets/feudalesimo.JPG"
import re from "@/assets/Re.jpg"
import Statuto from "@/assets/Statuto.jpg"
import first from "@/pages/OldRegime/content/txt_files/1.txt?raw"
import second from "@/pages/OldRegime/content/txt_files/2.txt?raw"
import third from "@/pages/OldRegime/content/txt_files/3.txt?raw"
import fourth from "@/pages/OldRegime/content/txt_files/4.txt?raw"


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
    <div className="first-part-spacer" aria-hidden="true" />
    <div>
    <DirButtonSqc content={"Parlamenti e corti supreme del sovrano"} content2={"Reati gravi, lesa maestà e interesse statale"} Title1={"ORGANO"} Title2={"AMBITO"} Title={"Giustizia regia: i tribunali del sovrano"} Active={Active} RealNumber={1} alt="Parlamento Italiano nel 1861" ImgSrc={regio} >{first}</DirButtonSqc>
    <DirButtonSqc content={"Nobiltà feudale e magistrati signorili"} content2={"Contadini e popolazioni residenti nel feudo"} Title1={"TITOLARE"} Title2={"SOGGETTO"} Title={"Giustizia signorile (o feudale)"}Active={Active} RealNumber={2} alt="La sottomissione di un nobile al suo re " ImgSrc={feudo}>{second}</DirButtonSqc>
    <DirButtonSqc content={"Immunità del clero dai tribunali ordinari"} content2={"Eresia, dottrina, morale e disciplina sacra"} Title1={"PRIVILEGIO DEL FORO"} Title2={"COMPETENZA"}Title={"Giustizia ecclesiastica e tribunali dell’Inquisizione"}Active={Active} RealNumber={3} alt="Luigi XIV riceve il Doge di Genova a Versailles il 15 maggio 1685" ImgSrc={re}>{third}</DirButtonSqc>
    <DirButtonSqc content={"Statuti comunali e regolamenti delle arti."} content2={"Controversie mercantili, contrattuali e cittadine"} Title1={"NATURA"} Title2={"FUNZIONE"}Title={"Carenza di personale e accesso limitato al lavoro"}Active={Active} RealNumber={4} alt="Statuto di Bologna del 1376" ImgSrc={Statuto} >{fourth}</DirButtonSqc>

    </div>
    </>

)
}

export default First_Part