import { useState } from "react"
import Icon from "@/components/shared/media/Icon/Icon"

import Single_Article from "@/pages/Constitution/components/Article/Single_Article"
import comma_1 from "@/pages/Constitution/content/Article/Articles/13th/Comma_1.txt?raw"
import comma_2 from "@/pages/Constitution/content/Article/Articles/13th/Comma_2.txt?raw"
import comma_3 from "@/pages/Constitution/content/Article/Articles/13th/Comma_3.txt?raw"
import comma_4 from "@/pages/Constitution/content/Article/Articles/13th/Comma_4.txt?raw"
import comma_5 from "@/pages/Constitution/content/Article/Articles/13th/Comma_5.txt?raw"
import Header from "@/pages/Constitution/content/Article/Articles/13th/Header.txt?raw"
import ArticleTemplate from "@/pages/Constitution/components/Article/Articles/Template"
import Data from "@/pages/Constitution/content/Article/Articles/13th/Commas.json"
import SectionHeader from "@/components/shared/layout/SectionHeader/SectionHeader"

function article_13(){
    const [id, setId] = useState(1);
    const comma = Data.find((comma) => comma.id === id);
    if (!comma) {
        throw new Error(`Comma ${id} non trovato nell'articolo 13.`)
    }
return(
    <>
    <section className="article-commas">
        <SectionHeader title="Articolo 13" level={2} />
        <div className="article-commas__list">
            <Single_Article id={1} function_id={setId} functional_id={id}>{comma_1}</Single_Article>
            <Single_Article id={2} function_id={setId} functional_id={id}>{comma_2}</Single_Article>
            <Single_Article id={3} function_id={setId} functional_id={id}>{comma_3}</Single_Article>
            <Single_Article id={4} function_id={setId} functional_id={id}>{comma_4}</Single_Article>
            <Single_Article id={5} function_id={setId} functional_id={id}>{comma_5}</Single_Article>
        </div>
    </section>
    <div className='fixed-articles'>
        <ul>
            <li>
            <div className="FixedTitle">
            <Icon name="book-open" color="var(--color-accent)" size={20} />
                <h4>INQUADRAMENTO GENERALE</h4>
            </div>
            </li>
            <li>{Header}</li>
        </ul>
        <ul>
            
            <li><ArticleTemplate {...comma} OnClickNext={() => setId(id+1)} OnClickPrev={() => setId(id-1)} MaxId={5}/></li>
        </ul>
    </div>
    </>
            )
}

export default article_13