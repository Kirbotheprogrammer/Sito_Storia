import '../../Chapter.css'
import Structure from "../../Structure"
import first from "./1.txt?raw"

function Chapter_2(){
    const Data = [first, "2"]
    return(
        <>
        <Structure Title={"TITOLO"} id={"2"} first_paragraph = {Data[0]} second_paragraph={Data[1]}></Structure>
        </>
    )

}

export default Chapter_2