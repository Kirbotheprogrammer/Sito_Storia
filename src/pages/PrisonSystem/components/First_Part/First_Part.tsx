import StatItem from "@/components/shared/data/StatItem/StatItem"
import Test from "@/assets/Carcere.jpg"
import Image from "@/components/shared/media/Image/Image"
import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import first from "@/pages/PrisonSystem/content/First_Part/1.txt?raw"

function First_Part(){
    return(
        <>
        <div>
            <FirstPartDiv  Title="Struttura degli istituti e criticità attuali">{first}</FirstPartDiv>
        <ul className="stat-grid">
            <StatItem value="189" label="Istituti per adulti"/>
            <StatItem value={<span>4<sup>2</sup></span>} label="Standard minimo europeo"/>
            <StatItem value="1 su 5" label="Tasso autolesionismo"/>
            <StatItem value="> 80" label="Suicidi nel 2025"/>
        </ul>
        <div className="centered-image-section">
            <Image img={Test} alt="Immagine di una prigione"/>
        </div>
        </div>
        </>
    )
}

export default First_Part