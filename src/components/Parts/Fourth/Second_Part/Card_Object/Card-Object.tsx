import { ReactNode } from "react";
import "./Card_Object.css";
import List from "../../../../List/List";

interface CardProps {
  id: number;
  Title: string;
  Description: string;
  Data?: Array<String>;
  Id?: string;
  Icon?: ReactNode
  IconList?: ReactNode
  TitleList?: string
}

function Card_Object({ id, Title, Description, Id, Icon, Data, IconList,TitleList}: CardProps) {
  console.log(IconList)
  return (
    <div className="Card">
      <ul>
        <li>
          <div className="Card-Title">
          {Icon}
          <h3>{Id == null ? `Tipologia ${id}` : Id}</h3>
          </div>
        </li>
        <li className="Card-Subtitle">
          <p>{Title}</p>
        </li>
        <li className="Card-Desc">
          {Description?.split("\n")
            .filter((line) => line.trim() !== "")
            .map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
        </li>
          {Data != null ? <li><List TitleList={TitleList} type2={IconList} data={Data} /></li> : null}
          </ul>
    </div>
  );
}

export default Card_Object;