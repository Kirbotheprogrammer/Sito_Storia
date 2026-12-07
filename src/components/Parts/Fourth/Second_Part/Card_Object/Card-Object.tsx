import "./Card_Object.css";

interface CardProps {
  id: number;
  Title: string;
  Description: string;
  Data?: React.ReactNode;
  Id?: string;
}

function Card_Object({ id, Title, Description, Id }: CardProps) {
  return (
    <div className="Card">
      <ul>
        <li>
          <h3>{Id == null ? `Tipologia ${id}` : Id}</h3>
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

      </ul>
    </div>
  );
}

export default Card_Object;