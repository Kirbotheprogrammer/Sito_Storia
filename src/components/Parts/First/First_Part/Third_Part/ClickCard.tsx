import { ReactNode } from "react";
import "./ClickCard.css"
import List from "../../../../List/List"
interface ClickCardProps{
    id: number;
    ideal_id: number;
    onClick: () => void;
    Phase?: number,
    Title: string,
    Desc: string,
    Footer: string
    Tag?: ReactNode
    list?: ReactNode

}

function ClickCard({id, ideal_id, onClick, Phase, Title, Desc, Footer, Tag, list} : ClickCardProps){
    return(
        <>
        <section className="ClickCard" id={(id===ideal_id) ? "active" : "not-active" } onClick={onClick}>
        {Phase != null ? <p className="Title">Fase {Phase}</p>: <p >{Tag}</p>}
        <h3>{Title}</h3>
        <p>{Desc}</p>
        
        <h5 className="Footer">{Footer}</h5>
        </section>
        </>
    )
}

export default ClickCard