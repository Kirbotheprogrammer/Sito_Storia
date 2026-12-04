import "./ClickCard.css"

interface ClickCardProps{
    id: number;
    ideal_id: number;
    onClick: () => void;
    Phase: number,
    Title: string,
    Desc: string,
    Footer: string

}

function ClickCard({id, ideal_id, onClick, Phase, Title, Desc, Footer} : ClickCardProps){
    return(
        <>
        <section className="ClickCard" id={(id===ideal_id) ? "active" : "not-active" } onClick={onClick}>
        <p className="Title">Fase {Phase}</p>
        <h3>{Title}</h3>
        <p>{Desc}</p>
        <h5 className="Footer">{Footer}</h5>
        </section>
        </>
    )
}

export default ClickCard