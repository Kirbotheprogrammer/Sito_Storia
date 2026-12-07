import { ReactNode } from "react";
import "./List.css"
interface ListProps{
    data?: Array<String>
    type?: ReactNode;
    type2?: ReactNode
    Title?: string,
    TitleList?: Array<String>
}

function fullList({data, type2, TitleList}: ListProps){
    return(
        <>
        <ul className="ListContainerCs">
        {data.map((value, index) => {
            return(
                <>
                <div className="ListGrid">
                <div className="HeaderList">
                {type2}
                {TitleList?.[index] && <h4>{TitleList[index]}</h4>} 
                </div>
                <li>
                    <p>{value}</p>
                </li>
                </div>
                </>
            );
        })}
        </ul>
        </>
    )
}

export default function List({TitleList, data, type, type2, Title}: ListProps){
    return(
        <>
        <div className="List">
        <div className="ListContent">
        {type}
        <h3>{Title}</h3>
        </div>
        {fullList({data, type2, TitleList})}
        </div>
        </>
    )
}
