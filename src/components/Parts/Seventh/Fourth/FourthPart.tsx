import { useState } from "react";
import SecondButton from "../../Fourth/Fourth_Part/SecondButton/SecondButton";
import DirButtonSqc from "../../Fourth/Fourth_Part/DirButtonSequence/DirButtonSequence";
import "../../Fourth/Fourth_Part/Fourth_Part.css"

import first from "./1.txt?raw"
import second from "./2.txt?raw"
import third from "./3.txt?raw"
import fourth from "./4.txt?raw"
import fifth from "./5.txt?raw"


SecondButton

function FourthPart(){
    const[Active, setActive] = useState(1)
return(
    <>
    <div className="ButtonsContainers">
    <SecondButton onClick={()=>setActive(1)} real_id={Active} id_active={1} id={"01"} Title={"Asia"} />
    <SecondButton onClick={()=>setActive(2)} real_id={Active} id_active={2} id={"02"} Title={"Medio Oriente"} />
    <SecondButton onClick={()=>setActive(3)} real_id={Active} id_active={3} id={"03"} Title={"Africa"} />
    <SecondButton onClick={()=>setActive(4)} real_id={Active} id_active={4} id={"04"} Title={"America"} />
    <SecondButton onClick={()=>setActive(5)} real_id={Active} id_active={5} id={"05"} Title={"Europa"} />

    </div>
    <span style={{display: "inline-block", paddingTop: "50px"}}></span>
    <div>
    <DirButtonSqc 
    Title={"Asia"} 
    Active={Active} 
    RealNumber={1} 
    tag={["Maggior numero di esecuzioni"]}
    >
    <p>{first}</p>
    </DirButtonSqc>

    <DirButtonSqc 
    Title={"Medio Oriente"} 
    Active={Active} 
    RealNumber={2}
    tag={["Molto diffusa • Numeri elevati"]}

    >
    <p>{second}</p>

    </DirButtonSqc>

        <DirButtonSqc 
    Title={"Africa"} 
    Active={Active} 
    RealNumber={3} 
    tag={["Somalia e Sud Sudan nel 2025"]}
    >
    <p>{third}</p>

    </DirButtonSqc>

        <DirButtonSqc 
    Title={"America"} 
    Active={Active} 
    RealNumber={4} 
    tag={["Unico Paese con esecuzioni 2025: USA"]}
    >
    <p>{fourth}</p>

    </DirButtonSqc>

        <DirButtonSqc 
    Title={"Europa"} 
    Active={Active} 
    RealNumber={5}
    tag={["Quasi ovunque abolita • Eccezione Bielorussia"]}
    >
    <p>{fifth}</p>

    </DirButtonSqc>
    </div>
    </>

)
}

export default FourthPart