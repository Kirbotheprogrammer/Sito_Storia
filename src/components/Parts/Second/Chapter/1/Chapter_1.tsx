import '../../Chapter.css'
import Structure from "../../Structure"
import first from "./1.txt?raw"

function Chapter_1(){
    const Data = [first, "2"]
    return(
        <>
        <Structure Title={"TITOLO"} id={"Contesto e Principi"} first_paragraph = {Data[0]} second_paragraph={Data[1]}></Structure>
        </>
    )

}

export default Chapter_1