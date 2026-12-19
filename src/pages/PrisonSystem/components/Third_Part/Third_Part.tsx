import "@/pages/PrisonSystem/components/Second_Part/Wrapper.css"
import InsiemeBarre from "@/pages/PrisonSystem/components/Third_Part/Barre/Insieme_Barre"
import '@/pages/PrisonSystem/components/Third_Part/Third_Part.css'
import { FormattedText } from "@/components/shared/text/TextContent/TextContent"
function ThirdPart(){
    return(
        <>
        <div className="Base-Wrapper prison-statistics">
        <h2>Articolazione dei 189 istituti penitenziari</h2>
        <div className="RelevantData-wrapper">
            <div className="BigNumber">
                <p className="prison-statistics__number">189</p>
            </div>
            <div className="RelevantData-Description">
            <p><b>Istituti penitenziari per adulti</b></p>
            <p><FormattedText content="Affiancati sul territorio nazionale dagli Istituti Penali per i Minorenni (IPM)." /></p>
            </div>
        </div>
        <InsiemeBarre />
        </div>
        </>
    )
}

export default ThirdPart