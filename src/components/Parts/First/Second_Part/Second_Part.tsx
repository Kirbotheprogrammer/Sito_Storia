import fourth from "../txt_files/FourthPart.txt?raw"
import Pyramid_shape from "./Pyramid_shape"
import { useState } from "react";
import DivPyramidInfo from "./DivPyramidInfo";
import first from "../txt_files/5.txt?raw"
import second from "../txt_files/6.txt?raw"
import third from "../txt_files/7.txt?raw"


function Second_Part(){
    const [activeId, setActiveId] = useState<number | 1>(1);    return(
        <>
        <section className="FirstHeader">
        <div className="Base-Wrapper">
        <Pyramid_shape
        id={activeId}
        OnHover={setActiveId}
        />        
        <DivPyramidInfo id={activeId} ideal_id={1}>{first}</DivPyramidInfo>
        <DivPyramidInfo id={activeId} ideal_id={2}>{second}</DivPyramidInfo>
        <DivPyramidInfo id={activeId} ideal_id={3}>{third}</DivPyramidInfo>

        <div className="Base-Description" style={{padding: "25px", textAlign: "left"}}>
            <h4>Il diritto d’asilo e l’immunità sacra</h4>
        <p>{fourth}</p>
        </div>
        </div>
        </section>
        </>
    )
}

export default Second_Part