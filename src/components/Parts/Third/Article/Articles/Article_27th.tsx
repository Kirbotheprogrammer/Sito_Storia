import { useState } from "react"
import Single_Article from "../Single_Article"
import comma_1 from "../Articles/27th/Comma_1.txt?raw"
import comma_2 from "../Articles/27th/Comma_2.txt?raw"
import comma_3 from "../Articles/27th/Comma_3.txt?raw"
import comma_4 from "../Articles/27th/Comma_4.txt?raw"
import Header from "../Articles/27th/Header.txt?raw"
import Data from "../Articles/27th/Commas.json"
import ArticleTemplate from "./Template"

function article_27(){
    const [id, setId] = useState(1);
    const comma = Data.find((comma) => comma.id === id);
return(
    <>
    <div>
        <ul style={{gap: "40px", display: "grid"}}>
            <h1>Articolo 27</h1>
            <Single_Article id={1} function_id={setId} functional_id={id}>{comma_1}</Single_Article>
            <Single_Article id={2} function_id={setId} functional_id={id}>{comma_2}</Single_Article>
            <Single_Article id={3} function_id={setId} functional_id={id}>{comma_3}</Single_Article>
            <Single_Article id={4} function_id={setId} functional_id={id}>{comma_4}</Single_Article>
        </ul>

    </div>
    <div className='fixed-articles'>
        <ul>
            <li><h4>INQUADRAMENTO GENERALE</h4></li>
            <li>{Header}</li>
        </ul>
        <ul>
            
            <li>{comma ? <ArticleTemplate {...comma} OnClickNext={() => setId(id+1)} OnClickPrev={() => setId(id-1)} MaxId={4}/> : <p>error</p>}</li>
        </ul>
    </div>
    </>
            )
}

export default article_27