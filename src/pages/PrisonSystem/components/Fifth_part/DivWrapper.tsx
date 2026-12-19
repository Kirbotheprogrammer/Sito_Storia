import "@/pages/PrisonSystem/components/Fifth_part/DivWrapper.css"
import { FormattedText } from "@/components/shared/text/TextContent/TextContent"

interface DivWrapperProps{
    Title: string,
    children: React.ReactNode
}

function DivWrapper({Title, children}: DivWrapperProps){
return(
    <>
    <div className="DataDivWrapper">
        <h2>{Title}</h2>
        <p><FormattedText content={children} /></p>
    </div>
    </>
)
}

export default DivWrapper