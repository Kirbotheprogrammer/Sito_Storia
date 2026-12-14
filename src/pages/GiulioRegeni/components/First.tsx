import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import StatItem from "@/components/shared/data/StatItem/StatItem"
import Image from "@/components/shared/media/Image/Image"
import Card_Object from "@/components/shared/data/ContentCard/Card-Object"
import SpanArticles from "@/components/shared/layout/ArticleSection/ArticleSection"

interface cards{
    data: string
    description: string
}

interface Wrapper{
    data: string
    description: string
}

const data : cards[] = [
    {
        data: "NASCITA",
        description: "Trieste, 1988"
    },
    {
        data: "SCOMPARSA",
        description: "25 Gen 2016"
    },
    {
        data: "RITROVAMENTO",
        description: "3 Feb 2016"
    },
    {
        data: "SENTENZA ROMA",
        description: "28 Set 2026"
    }
]

const wrapperdata : Wrapper[] = [
    {
        data: "ciao",
        description: "test"
    },
    {
        data: "ciao",
        description: "test"
    },
    {
        data: "ciao",
        description: "test"
    },
    
]

export default function First_Part(){
    return(
        <>
        <div>
            <FirstPartDiv  Title="Giulio Regeni">TEST</FirstPartDiv>
        <ul className="stat-grid">
            {data.map((value) => (
                <StatItem key={value.data} value={value.data} label={value.description} />
            ))}
        </ul>
        <div className="centered-image-section">
            <Image alt="Giulio Regeni"/>
        </div>
        <div className="Card-Wrapper">
        {wrapperdata.map((value, index) => (
            <Card_Object key={`${value.data}-${index}`} Id={value.data} Description={value.description} />
        ))}
        </div>
        <SpanArticles />
        </div>
        </>
    )
}