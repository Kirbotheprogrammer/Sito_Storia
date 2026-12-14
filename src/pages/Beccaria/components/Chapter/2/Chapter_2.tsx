import '@/pages/Beccaria/components/Chapter.css'
import Structure from "@/pages/Beccaria/components/Structure"
import first from "@/pages/Beccaria/content/Chapter/2/1.txt?raw"

function Chapter_2(){
    const Data = [first, "Il paradosso dell'innocente: se non resiste al dolore, confessa un reato che non ha commesso pur di far cessare la sofferenza; se invece resiste, avrà comunque subito una punizione ingiusta."]
    return(
        <>
        <Structure Title={"DELLA TORTURA - LA CRITICA DI BECCARIA"} id={"XVI"} first_paragraph = {Data[0]} second_paragraph={Data[1]}></Structure>
        </>
    )

}

export default Chapter_2