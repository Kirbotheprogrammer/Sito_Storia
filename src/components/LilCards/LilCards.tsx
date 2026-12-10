import "./LilCards.css"

interface LilCardsProps{
    Title?: String
    Desc?: String
}



export default function LilCards({Title, Desc}: LilCardsProps){
    return(
        <>
        <div className="LilCards">
        <h4 style={{color: "rgb(136 19 55)"}}>{Title}</h4>
        <p>{Desc}</p>
        </div>
        </>
    )
}