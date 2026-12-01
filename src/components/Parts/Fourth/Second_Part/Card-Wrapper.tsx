import Card_Object from "./Card_Object/Card-Object"
import "./Wrapper.css"

function Card_Wrapper(){
    return(
    <>
    <div className="Card-Wrapper">
        <Card_Object id={1} Title={"Case Circondariali"} Description={"test"} />
        <Card_Object id={2} Title={"Case di Reclusione"} Description={"test"}/>
        <Card_Object id={3} Title={"Istituti Penali per i Minorenni (IPM)"} Description={"test"}/>
    </div>
    </>
    )

}

export default Card_Wrapper