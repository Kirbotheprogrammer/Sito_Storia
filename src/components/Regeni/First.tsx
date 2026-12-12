import FirstPartDiv from "../Parts/Fourth/First_Part/FirstPartDiv"
import First_Part_Grid from "../Parts/Fourth/First_Part/First_Part_Grid"
import Image from "../Image/Image"
import '../Parts/Fourth/First_Part/First_Part.css'
import Card_Object from "../Parts/Fourth/Second_Part/Card_Object/Card-Object"
import '../../App.css'
import '../Parts/Seventh.css'
import "../Parts/First/First.css"
import "../Parts/Fourth/Second_Part/Wrapper.css"
import SpanArticles from "../Parts/First/Span/Span"

interface cards{
    data: string
    description: string
}

interface Wrapper{
    data: string
    description: string
}

const data : cards[] = [
    {
        data: "NASCITA",
        description: "Trieste, 1988"
    },
    {
        data: "SCOMPARSA",
        description: "25 Gen 2016"
    },
    {
        data: "RITROVAMENTO",
        description: "3 Feb 2016"
    },
    {
        data: "SENTENZA ROMA",
        description: "28 Set 2026"
    }
]

const wrapperdata : Wrapper[] = [
    {
        data: "ciao",
        description: "test"
    },
    {
        data: "ciao",
        description: "test"
    },
    {
        data: "ciao",
        description: "test"
    },
    
]

export default function First_Part(){
    return(
        <>
        <div>
            <FirstPartDiv  Title="Giulio Regeni">TEST</FirstPartDiv>
        <div className="Prison-Data">
            <ul>
                {data.map((value =>
                    <First_Part_Grid data={value.data} description={value.description}/>
                ))}
            </ul>
        </div>
        <div className="Prison-Image-Wrapper">
            <Image alt="Giulio Regeni"/>
        </div>
        <div className="Card-Wrapper">
        {wrapperdata.map((value =>
            <Card_Object Id={value.data} Description={value.description}></Card_Object>
        ))}
        </div>
        <SpanArticles />
        </div>
        </>
    )
}