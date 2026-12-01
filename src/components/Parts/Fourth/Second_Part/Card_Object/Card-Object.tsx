import './Card_Object.css'
interface CardProps{
    id: number,
    Title: String,
    Description: String
}

function Card_Object({id, Title, Description} : CardProps){
    return(
        <>
        <div className="Card">
        <ul>
            <li><h3>Tipologia {id}</h3></li>
            <li><p>{Title}</p></li>
            <li><p>{Description}</p></li>
        </ul>
        </div>
        </>
    )
}

export default Card_Object