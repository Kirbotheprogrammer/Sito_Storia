import Card_Object from "./Card_Object/Card-Object"
import "./Wrapper.css"
import first from "../Fourth_Part/1.txt?raw"
import second from "../Fourth_Part/2.txt?raw"
import third from "../Fourth_Part/3.txt?raw"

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