import type { ReactNode } from 'react'
import { FormattedText } from '@/components/shared/text/TextContent/TextContent'
import './ClickCard.css'
interface ClickCardProps{
    id: number;
    ideal_id: number;
    onClick: () => void;
    Phase?: number,
    Title: string,
    Desc: string,
    Footer: string
    Tag?: ReactNode
}

function ClickCard({id, ideal_id, onClick, Phase, Title, Desc, Footer, Tag} : ClickCardProps){
    return(
        <>
        <section className="ClickCard" id={(id===ideal_id) ? "active" : "not-active" } onClick={onClick}>
        {Phase != null ? <p className="Title">Fase {Phase}</p>: <p >{Tag}</p>}
        <h3>{Title}</h3>
        <p><FormattedText content={Desc} /></p>
        
        <h5 className="Footer">{Footer}</h5>
        </section>
        </>
    )
}

export default ClickCard