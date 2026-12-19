import "@/components/shared/layout/FooterTag/FooterTag.css"
import { FormattedText } from "@/components/shared/text/TextContent/TextContent"

interface FooterTagProps{
    description: string
    year: string
}

export default function FooterTag({description, year}:FooterTagProps){
    return(
        <div className="FooterTag">
        <p className="YearTag">{year}</p>
        <p className="FooterTag-description"><FormattedText content={description} /></p>
        </div>
    )
}