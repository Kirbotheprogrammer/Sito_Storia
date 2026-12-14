import "@/components/shared/layout/FooterTag/FooterTag.css"

interface FooterTagProps{
    description: string
    year: string
}

export default function FooterTag({description, year}:FooterTagProps){
    return(
        <div className="FooterTag">
        <p className="YearTag">{year}</p>
        <p className="FooterTag-description">{description}</p>
        </div>
    )
}