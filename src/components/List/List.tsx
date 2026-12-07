import { ReactNode } from "react";
import "./List.css"
interface ListProps{
    data: Array<String>
    type?: ReactNode;
    type2?: ReactNode
}

function fullList({data}: ListProps){
    return(
        <>
        <ul>
        {data.map((value, index) => {
            return(
                <>
                <li>{value}</li>
                </>
            );
        })}
        </ul>
        </>
    )
}

export default function List({data, type, type2}: ListProps){
    return(
        <>
        <div className="List">
        <div className="ListContent">
        {type}
        <h3>Title</h3>
        </div>
        {type2}
        {fullList({data})}
        </div>
        </>
    )
}
