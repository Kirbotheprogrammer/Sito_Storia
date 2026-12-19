import fourth from "@/pages/OldRegime/content/txt_files/FourthPart.txt?raw"
import Pyramid_shape from "@/pages/OldRegime/components/Second_Part/Pyramid_shape"
import { useState } from "react";
import DivPyramidInfo from "@/pages/OldRegime/components/Second_Part/DivPyramidInfo";
import first from "@/pages/OldRegime/content/txt_files/5.txt?raw"
import second from "@/pages/OldRegime/content/txt_files/6.txt?raw"
import third from "@/pages/OldRegime/content/txt_files/7.txt?raw"
import { TextContent } from "@/components/shared/text/TextContent/TextContent"


function Second_Part(){
    const [activeId, setActiveId] = useState(1);
    return(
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

        <div className="Base-Description">
            <h4>Il diritto d’asilo e l’immunità sacra</h4>
        <TextContent content={fourth} />
        </div>
        </div>
        </section>
        </>
    )
}

export default Second_Part