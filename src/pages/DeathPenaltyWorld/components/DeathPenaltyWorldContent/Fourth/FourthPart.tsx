import { useState } from "react";
import SecondButton from "@/components/shared/SequenceControls/SecondButton/SecondButton";
import DirButtonSqc from "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSequence";
import { FormattedText } from "@/components/shared/text/TextContent/TextContent";
import "@/pages/PrisonSystem/components/Fourth_Part/Fourth_Part.css"

import first from "@/pages/DeathPenaltyWorld/content/DeathPenaltyWorldContent/Fourth/1.txt?raw"
import second from "@/pages/DeathPenaltyWorld/content/DeathPenaltyWorldContent/Fourth/2.txt?raw"
import third from "@/pages/DeathPenaltyWorld/content/DeathPenaltyWorldContent/Fourth/3.txt?raw"
import fourth from "@/pages/DeathPenaltyWorld/content/DeathPenaltyWorldContent/Fourth/4.txt?raw"
import fifth from "@/pages/DeathPenaltyWorld/content/DeathPenaltyWorldContent/Fourth/5.txt?raw"
import '@/pages/DeathPenaltyWorld/components/DeathPenaltyWorldContent/Fourth/FourthPart.css'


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
    <div className="fourth-part-spacer" aria-hidden="true" />
    <div>
    <DirButtonSqc 
    Title={"Asia"} 
    Active={Active} 
    RealNumber={1} 
    tag={["Maggior numero di esecuzioni"]}
    >
    <p><FormattedText content={first} /></p>
    </DirButtonSqc>

    <DirButtonSqc 
    Title={"Medio Oriente"} 
    Active={Active} 
    RealNumber={2}
    tag={["Molto diffusa • Numeri elevati"]}

    >
    <p><FormattedText content={second} /></p>

    </DirButtonSqc>

        <DirButtonSqc 
    Title={"Africa"} 
    Active={Active} 
    RealNumber={3} 
    tag={["Somalia e Sud Sudan nel 2025"]}
    >
    <p><FormattedText content={third} /></p>

    </DirButtonSqc>

        <DirButtonSqc 
    Title={"America"} 
    Active={Active} 
    RealNumber={4} 
    tag={["Unico Paese con esecuzioni 2025: USA"]}
    >
    <p><FormattedText content={fourth} /></p>

    </DirButtonSqc>

        <DirButtonSqc 
    Title={"Europa"} 
    Active={Active} 
    RealNumber={5}
    tag={["Quasi ovunque abolita • Eccezione Bielorussia"]}
    >
    <p><FormattedText content={fifth} /></p>

    </DirButtonSqc>
    </div>
    </>

)
}

export default FourthPart