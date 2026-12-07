import '../../Chapter.css'
import Structure from "../../Structure"
import first from "./1.txt?raw"

function Chapter_3(){
    const Data = [first, "3"]
    return(
        <>
        <Structure Title={"TITOLO"} id={"3"} first_paragraph = {Data[0]} second_paragraph={Data[1]}></Structure>
        </>
    )

}

export default Chapter_3