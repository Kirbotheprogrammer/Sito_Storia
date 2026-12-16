import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import StatItem from "@/components/shared/data/StatItem/StatItem"
import Image from "@/components/shared/media/Image/Image"
import Card_Object from "@/components/shared/data/ContentCard/Card-Object"
import SpanArticles from "@/components/shared/layout/ArticleSection/ArticleSection"
import gr from "../../../assets/giulio-regenii.png"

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
        data: "Formazione e studi a Cambridge",
        description: "Giulio Regeni era un giovane ricercatore italiano, nato nel 1988 a Trieste. Studiava all'Università di Cambridge, in Inghilterra, ed era specializzato in studi politici ed economici."
    },
    {
        data: "Formazione e studi a Cambridge",
        description: "Nel 2015 si trovava al Cairo, in Egitto, per svolgere una ricerca sul campo dedicata ai sindacati dei venditori ambulanti."
    },
    {
        data: "25 gennaio – 3 febbraio 2016",
        description: "Il 25 gennaio 2016 Giulio scomparve improvvisamente al Cairo, preoccupando subito la famiglia e le autorità italiane. Il 3 febbraio 2016 il suo corpo venne ritrovato lungo una strada tra il Cairo e Alessandria."
    },
    
]

export default function First_Part(){
    return(
        <>
        <div>
            <FirstPartDiv  Title="Giulio Regeni"></FirstPartDiv>
        <ul className="stat-grid">
            {data.map((value) => (
                <StatItem key={value.data} value={value.data} label={value.description} />
            ))}
        </ul>
        <div className="centered-image-section">
            <Image 
            img={gr}
            alt="Giulio Regeni e Amnesty International"/>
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