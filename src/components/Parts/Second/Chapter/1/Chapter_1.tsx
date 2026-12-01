import '../../Chapter.css'
import Structure from "../../Structure"

function Chapter_1(){
    const first_paragraph = "Questo è un bel test"
    const second_paragraph = "Pure lui è un test"
    return(
        <>
        <Structure Title={"TITOLO"} id={1} first_paragraph = {first_paragraph} second_paragraph={second_paragraph}></Structure>
        </>
    )

}

export default Chapter_1