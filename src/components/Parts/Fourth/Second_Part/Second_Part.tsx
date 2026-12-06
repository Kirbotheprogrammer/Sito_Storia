import Image from "../../../Image/Image"
import Carcere from "../../../../assets/Carcere_2.jpg"
import Card_Wrapper from "./Card-Wrapper"
import "./Wrapper.css"
import ThirdPart from "../Third_Part/Third_Part"
import first from "./1.txt?raw"

function SecondPart(){
    return(
        <>
        <section className="FirstHeader">
        <div className="Base-Wrapper">
        <h1>Struttura e regimi detentivi principali</h1>
        <div className="Base-Description">
        <p style={{textAlign: "left", paddingLeft: "40px"}}>{first}</p>
        </div>
        <Image img={Carcere} alt="Immagine di un istituto penitenziario" />
        <Card_Wrapper />
        </div>
        <ThirdPart />
        </section>
        </>
    )
}

export default SecondPart