import FirstPartDiv from "../../Fourth/First_Part/FirstPartDiv"
import ClickCard from "../First_Part/Third_Part/ClickCard"
import Arrow from "../First_Part/Third_Part/Arrow"
import fifth from "../../First/txt_files/SixthPart.txt?raw"
import { useState } from "react"
import first from "../txt_files/CardFirst.txt?raw"
import second from "../txt_files/CardSecond.txt?raw"
import third from "../txt_files/CardThird.txt?raw"
import Wrapper from "../ThirdPartWrapper/ThirdPartWrapper"


function FifthPart(){
    const[id, setId] = useState(1)
    return(
        <>
    <Wrapper>
        <FirstPartDiv Title="La giustizia nell’Antico Regime">
        <p>{fifth}</p>
        </FirstPartDiv>
        <div className="Card-Section">
        <ClickCard Desc={first} Phase={1} Footer="Presupposto istruttorio" Title="Indizi gravi ma prova incompleta" id={id} ideal_id={1} onClick={() => setId(1)}/>
        <Arrow />
        <ClickCard Desc={second} Phase={2} Footer="Estorsione della «regina delle prove»" Title="Sala dei tormenti" id={id} ideal_id={2} onClick={() => setId(2)}/>
        <Arrow />
        <ClickCard Desc={third} Phase={3} Footer="Convalida formale dell’atto" Title="Ratifica «spontanea»" id={id} ideal_id={3} onClick={() => setId(3)}/>
        </div>
    </Wrapper>
        </>
    )
}    

export default FifthPart
