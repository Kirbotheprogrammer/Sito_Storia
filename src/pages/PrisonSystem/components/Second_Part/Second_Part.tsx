import Image from "@/components/shared/media/Image/Image"
import Carcere from "@/assets/Carcere_2.jpg"
import Card_Wrapper from "@/pages/PrisonSystem/components/Second_Part/Card-Wrapper"
import "@/pages/PrisonSystem/components/Second_Part/Wrapper.css"
import ThirdPart from "@/pages/PrisonSystem/components/Third_Part/Third_Part"
import first from "@/pages/PrisonSystem/content/Second_Part/1.txt?raw"
import { TextContent } from '@/components/shared/text/TextContent/TextContent'

function SecondPart(){
    return(
        <>
        <section className="FirstHeader">
        <div className="Base-Wrapper">
        <h2>Struttura e regimi detentivi principali</h2>
        <div className="Base-Description">
        <TextContent content={first} />
        </div>
        <Image img={Carcere} alt="Immagine di un istituto penitenziario" />
        <Card_Wrapper />
        </div>
        <ThirdPart />
        </section>
        </>
    )
}

export default SecondPart