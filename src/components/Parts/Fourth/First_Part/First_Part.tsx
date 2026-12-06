import First_Part_Grid from "./First_Part_Grid"
import './First_Part.css'
import Test from "../../../../assets/Carcere.jpg"
import Image from "../../../Image/Image"
import FirstPartDiv from "./FirstPartDiv"
import first from "./1.txt?raw"

function First_Part(){
    return(
        <>
        <div>
            <FirstPartDiv  Title="Struttura degli istituti e criticità attuali">{first}</FirstPartDiv>
        <div className="Prison-Data">
            <ul>
                <First_Part_Grid data={"189"} description={"Istituti per adulti"}/>
                <First_Part_Grid data={<><p>4<sup>2</sup></p></>} description={"Standard minimo europeo"}/>
                <First_Part_Grid data={"1 su 5"} description={"Tasso autolesionismo"}/>
                <First_Part_Grid data={"> 80"} description={"Suicidi nel 2025"}/>
            </ul>
        </div>
        <div className="Prison-Image-Wrapper">
            <Image img={Test} alt="Immagine di una prigione"/>
        </div>
        </div>
        </>
    )
}

export default First_Part