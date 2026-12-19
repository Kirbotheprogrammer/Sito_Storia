import '@/pages/Beccaria/components/Chapter.css'
import Structure from "@/pages/Beccaria/components/Structure"
import first from "@/pages/Beccaria/content/Chapter/1/1.txt?raw"

function Chapter_1(){
    const Data = [
        first,
        "**Principio cardine**: la giustizia deve basarsi sulla **ragione**, non sulla **violenza o sulla vendetta**; le pene devono essere **proporzionate ai reati**, **uguali per tutti** e finalizzate alla **prevenzione**.",
    ]
    return(
        <>
        <Structure Title={"L'ILLUMINISMO E IL DIRITTO DI PUNIRE"} id={"Contesto e Principi"} first_paragraph = {Data[0]} second_paragraph={Data[1]}></Structure>
        </>
    )

}

export default Chapter_1