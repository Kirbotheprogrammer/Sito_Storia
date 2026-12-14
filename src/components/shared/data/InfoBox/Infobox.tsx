import "@/components/shared/data/InfoBox/Infobox.css"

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
        {details?.map((value =>
            <li>{value}</li>
        ))}
        </ul>
        </section>
        </>
    )
}