import First_Part_Grid from "./First_Part_Grid"
import './First_Part.css'
import Test from "../../../../assets/Carcere.jpg"
import Image from "../../../Image/Image"

function First_Part(){
    return(
        <>
        <div>
        <h1>Cangemi Part</h1>
        <p>Descrizione Descrizione Descrizione Descrizione Descrizione Descrizione Descrizione Descrizione 
        Descrizione Descrizione Descrizione Descrizione Descrizione Descrizione Descrizione Descrizione
        Descrizione Descrizione Descrizione Descrizione Descrizione Descrizione Descrizione Descrizione
        Descrizione Descrizione Descrizione Descrizione Descrizione Descrizione Descrizione Descrizione
        </p>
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