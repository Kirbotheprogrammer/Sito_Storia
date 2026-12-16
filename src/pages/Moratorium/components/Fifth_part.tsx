import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import Comparisions from "@/components/shared/data/Comparisons/Comparisions"
import Data from "@/pages/Moratorium/content/Data.json"
import First from "@/pages/Moratorium/components/First"
import Image from "@/components/shared/media/Image/Image"
import "@/pages/Moratorium/components/MoratoriumPage.css"
import moratonu from "../../../assets/moratoria.jpeg"

export default function Fifth_part(){
return(
    <>
    <section className="Articles moratorium-page">
        <div>
        <FirstPartDiv Title="La moratoria del 2007 dell'Assemblea generale delle Nazioni Unite"></FirstPartDiv>
        <Image 
        img={moratonu}
        alt="La moratoria ONU contro la pena di morte" />
        <Comparisions IdealTitle="" Anno="18 dicembre 2007" Ente="Onu" data={Data} />
        </div>
        <div>
        <FirstPartDiv Title="Obiettivi e contenuti della Risoluzione 62/149" />
        <First />

        </div>

    </section>
    </>
)
}
