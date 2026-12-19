import "@/components/shared/data/InfoBox/Infobox.css"
import { FormattedText } from "@/components/shared/text/TextContent/TextContent"

interface InfoBox{
    title?: string
    details?: string[]
}

export default function InfoBox({title, details}: InfoBox){
    return(
        <>
        <section className="InfoBox">
        <h4>{title}</h4>
        <ul>
        {details?.map((value, index) =>
            <li key={`${index}-${value}`}><FormattedText content={value} /></li>
        )}
        </ul>
        </section>
        </>
    )
}