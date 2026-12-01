import Structure from "../../Structure"

function Chapter_2(){
    const first_paragraph = "Questo è un altro test"
    const second_paragraph = "Qui ci va l'analisi del capitolo"
    return(
        <>
        <Structure Title={"TITOLO"} id={2} first_paragraph = {first_paragraph} second_paragraph={second_paragraph}></Structure>
        </>
    )

}

export default Chapter_2