import { useState } from "react"
import Single_Article from "../Single_Article"
import comma_1 from "../Articles/27th/Comma_1.txt?raw"
import comma_2 from "../Articles/27th/Comma_2.txt?raw"
import comma_3 from "../Articles/27th/Comma_3.txt?raw"
import comma_4 from "../Articles/27th/Comma_4.txt?raw"

function article_27(){
    const [id, setId] = useState(1);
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
            <li>{id === 1 ? "ciao Ancora" : id === 2 ? "test due" : id === 3 ? "test tre" : id === 4 ? "test quattro" : "test cinque"}</li>
        </ul>
    </div>
    </>
            )
}

export default article_27