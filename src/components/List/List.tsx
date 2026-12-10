import { ReactNode } from "react";
import "./List.css";

export interface ListProps {
    data?: Array<string>;
    type?: ReactNode;
    type2?: ReactNode;
    Title?: string;
    TitleList?: Array<string>;
}

function fullList({ data = [], type2, TitleList }: ListProps) {
    return (
        <ul className="ListContainerCs">
            {data.map((value, index) => (
                <div className="ListGrid" key={index}>
                    <div className="HeaderList">
                        {type2}
                        {TitleList?.[index] && <h4>{TitleList[index]}</h4>}
                    </div>
                    <li>
                        <p>{value}</p>
                    </li>
                </div>
            ))}
        </ul>
    );
}

export default function List({ TitleList, data, type, type2, Title }: ListProps) {
    return (
        <div className="List">
            <div className="ListContent">
                {type}
                {Title && <h3>{Title}</h3>}
            </div>
            {fullList({ data, type2, TitleList })}
        </div>
    );
}
