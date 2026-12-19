import { Children, type ReactNode } from "react";
import { FormattedText } from "@/components/shared/text/TextContent/TextContent";
import "@/pages/OldRegime/components/SixthPart/BeccariaDesc.css"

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
            <h2>{Title}</h2>
        </div>
        <div className="BeccariaDescription">
            <p><FormattedText content={childArray[0]} /></p>
        </div>
        <div className="BeccariaFooter">
            <p><i><FormattedText content={childArray[1]} /></i></p>
        </div>
    </section>
    </>
)
}

export default BeccariaDesc