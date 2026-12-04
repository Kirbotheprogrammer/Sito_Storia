import DivLeft from "./DivLeft"
import "./LeftPart.css"
import first from "../txt_files/LeftFirst.txt?raw"
import second from "../txt_files/LeftSecond.txt?raw"
import Image from "../../../Image/Image"
import BeccariaDesc from "./BeccariaDesc"
import beccaria from "../txt_files/Beccaria_Text.txt?raw"
import beccaria2 from "../txt_files/Beccaria_Text2.txt?raw"
import focault from "../../../../assets/Foucault.jpg"
function LeftPart(){
    return(
        <>
        <div className="LeftWrapper">
        <div className="WrapperElements">
        <DivLeft>{first}</DivLeft>
        <p>{second}</p>
        <Image alt="Micheal Focault" img={focault}/>
        </div>
        <div className="BeccariaWrapper">
            <BeccariaDesc Header="Il punto di svolta • 1764" date="Livorno, 1764" Title="Cesare Beccaria e l’Illuminismo penale">
                {beccaria}
                {beccaria2}
                </BeccariaDesc>
        </div>
        </div>
        </>
    )
}

export default LeftPart