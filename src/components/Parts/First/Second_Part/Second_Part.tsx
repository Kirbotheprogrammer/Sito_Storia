import fourth from "../txt_files/FourthPart.txt?raw"
import Pyramid_shape from "./Pyramid_shape"

function Second_Part(){
    return(
        <>
        <section className="FirstHeader">
        <div className="Base-Wrapper">
        <h1>test</h1>
        <Pyramid_shape />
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