import DivLeft from "@/pages/OldRegime/components/SixthPart/DivLeft"
import "@/pages/OldRegime/components/SixthPart/LeftPart.css"
import first from "@/pages/OldRegime/content/txt_files/LeftFirst.txt?raw"
import second from "@/pages/OldRegime/content/txt_files/LeftSecond.txt?raw"
import Image from "@/components/shared/media/Image/Image"
import BeccariaDesc from "@/pages/OldRegime/components/SixthPart/BeccariaDesc"
import beccaria from "@/pages/OldRegime/content/txt_files/Beccaria_Text.txt?raw"
import beccaria2 from "@/pages/OldRegime/content/txt_files/Beccaria_Text2.txt?raw"
import focault from "@/assets/Foucault.jpg"
import { FormattedText } from "@/components/shared/text/TextContent/TextContent"
function LeftPart(){
    return(
        <>
        <div className="LeftWrapper">
        <div className="WrapperElements">
        <DivLeft>{first}</DivLeft>
        <p><FormattedText content={second} /></p>
        <Image alt="Micheal Focault" img={focault}/>
        </div>
        <div className="BeccariaWrapper">
            <BeccariaDesc Header="Il punto di svolta • 1764" date="Livorno, 1764" Title="Cesare Beccaria e l’Illuminismo penale">
                {beccaria}
                {beccaria2}
                </BeccariaDesc>
        </div>
        </div>
        </>
    )
}

export default LeftPart