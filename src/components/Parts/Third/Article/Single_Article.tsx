import "./Single_Article.css"
import { useState } from "react"


interface Single_ArticleProps{
    id: number,
    children: React.ReactNode
    function_id: React.Dispatch<React.SetStateAction<number>>
    functional_id : number;
}

function Single_Article({id, children, function_id, functional_id}: Single_ArticleProps){
    return(
    
    <>
    <div className="Comma" onClick={() => function_id(id)}>
    <li id={functional_id === id ? 'active' : 'not-active'}>
    <p><b>Comma {id}</b></p>
    <p>{children}</p>
    </li>
    </div>
    </>
    )
}

export default Single_Article