import Structure from "../../Structure"

function Chapter_3(){
    const Data = ["first", "2"]
    return(
        <>
        <Structure Title={"TITOLO"} id={"3"} first_paragraph = {Data[0]} second_paragraph={Data[1]}></Structure>
        </>
    )

}

export default Chapter_3