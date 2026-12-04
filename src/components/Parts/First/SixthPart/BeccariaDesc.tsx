import { Children, type ReactNode } from "react";
import "./BeccariaDesc.css"

interface BeccariaDescProps{
    children: ReactNode,
    Title: string
    Header: string
    date: string
}

function BeccariaDesc({children, Title, Header, date}: BeccariaDescProps){
    const childArray = Children.toArray(children);
    return(
    <>
    <div className="BeccariaHeader">
        <p id="Title">{Header}</p>
        <p id="date">{date}</p>
    </div>
    <hr></hr>
    <section>
        <div>
            <h1>{Title}</h1>
        </div>
        <div className="BeccariaDescription">
            <p>{childArray[0]}</p>
        </div>
        <div className="BeccariaFooter">
            <p><i>{childArray[1]}</i></p>
        </div>
    </section>
    </>
)
}

export default BeccariaDesc