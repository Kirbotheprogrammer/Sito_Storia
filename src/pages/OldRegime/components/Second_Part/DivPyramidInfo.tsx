import "@/pages/OldRegime/components/Second_Part/Pyramid.css"
import { TextContent } from "@/components/shared/text/TextContent/TextContent"

interface DivPyramidInfoProps{
    children: string
    id: number | null
    ideal_id: number
}

function DivPyramidInfo({children, id, ideal_id} : DivPyramidInfoProps){
    return(    
        <>
        <div className="DivPyramidInfo" data-active={Number(id) === ideal_id} data-tier={(ideal_id === 1) ? "clero" : (ideal_id === 2) ? "nobilta" : "terzo"}>
        <TextContent content={children} />
        </div>
        </>
    )
}

export default DivPyramidInfo