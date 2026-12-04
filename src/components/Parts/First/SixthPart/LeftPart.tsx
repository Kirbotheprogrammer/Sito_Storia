import DivLeft from "./DivLeft"
import "./LeftPart.css"
import first from "../txt_files/LeftFirst.txt?raw"
import second from "../txt_files/LeftSecond.txt?raw"
import Image from "../../../Image/Image"
import BeccariaDesc from "./BeccariaDesc"
import beccaria from "../txt_files/Beccaria_Text.txt?raw"

function LeftPart(){
    return(
        <>
        <div className="LeftWrapper">
        <div className="WrapperElements">
        <DivLeft>{first}</DivLeft>
        <p>{second}</p>
        <Image alt="test"/>
        </div>
        <div className="BeccariaWrapper">
            <BeccariaDesc>{beccaria}</BeccariaDesc>
        </div>
        </div>
        </>
    )
}

export default LeftPart