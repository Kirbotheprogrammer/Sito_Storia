import fourth from "../txt_files/FourthPart.txt?raw"
import Pyramid_shape from "./Pyramid_shape"
import { useState } from "react";
import DivPyramidInfo from "./DivPyramidInfo";

function Second_Part(){
    const [activeId, setActiveId] = useState<number | 1>(1);    return(
        <>
        <section className="FirstHeader">
        <div className="Base-Wrapper">
        <Pyramid_shape
        id={activeId}
        OnHover={setActiveId}
        />        
        <DivPyramidInfo id={activeId} ideal_id={1}>test</DivPyramidInfo>
        <DivPyramidInfo id={activeId} ideal_id={2}>test2</DivPyramidInfo>
        <DivPyramidInfo id={activeId} ideal_id={3}>test3</DivPyramidInfo>

        <div className="Base-Description" style={{padding: "25px", textAlign: "left"}}>
            <h4>test2</h4>
        <p>{fourth}!</p>
        </div>
        </div>
        </section>
        </>
    )
}

export default Second_Part