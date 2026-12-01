import Image from "../../../Image/Image"
import Carcere from "../../../../assets/Carcere_2.jpg"
import Card_Wrapper from "./Card-Wrapper"
import "./Wrapper.css"
import ThirdPart from "../Third_Part/Third_Part"

function SecondPart(){
    return(
        <>
        <section className="FirstHeader">
        <div className="Base-Wrapper">
        <div className="Base-Description">
        <p>Questa Desc. è da modificare!</p>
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