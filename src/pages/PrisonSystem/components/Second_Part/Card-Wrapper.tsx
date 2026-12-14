import Card_Object from "@/components/shared/data/ContentCard/Card-Object"
import "@/pages/PrisonSystem/components/Second_Part/Wrapper.css"
import first from "@/pages/PrisonSystem/content/Fourth_Part/1.txt?raw"
import second from "@/pages/PrisonSystem/content/Fourth_Part/2.txt?raw"
import third from "@/pages/PrisonSystem/content/Fourth_Part/3.txt?raw"

function Card_Wrapper(){
    return(
    <>
    <div className="Card-Wrapper">
        <Card_Object id={1} Title={"Case Circondariali"} Description={first} />
        <Card_Object id={2} Title={"Case di Reclusione"} Description={second}/>
        <Card_Object id={3} Title={"Istituti Penali per i Minorenni (IPM)"} Description={third}/>
    </div>
    </>
    )

}

export default Card_Wrapper