import "@/pages/OldRegime/components/SixthPart/LeftPart.css"
import { FormattedText } from "@/components/shared/text/TextContent/TextContent"

interface DivLeftProps{
    children: React.ReactNode
}

function DivLeft({children} : DivLeftProps){
    return(
        <>
        <div className="LeftHeader">
        <p><FormattedText content={children} /></p>
        </div>
        </>
    )
}

export default DivLeft