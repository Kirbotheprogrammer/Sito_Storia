import "@/pages/PrisonSystem/components/Third_Part/Barre/Barre.css";
import { useState } from "react";
import { FormattedText } from "@/components/shared/text/TextContent/TextContent";

interface BarreProps {
  percentage: number;
  first_color: string;
  second_color: string;
  Title: string;
  description: string
}

function Barre({ percentage, first_color, second_color, Title, description }: BarreProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY}px`);
  }; 

  return (
    <>
    <div className="FullBar-Wrapper">
    <div className="Bar-wrapper">
      <p style={{textAlign: "left"}}><FormattedText content={Title} /></p>
      <p style={{textAlign: "right"}}><FormattedText content={description} /></p>
    </div>

    <section className="SingleBar" onMouseMove={handleMouseMove}>

      <div
        className="Bar"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          width: `${percentage}%`,
          backgroundImage: `linear-gradient(to right, ${first_color}, ${second_color})`,
        }}
      ></div>

      <div className="SecondBar"></div>
      

      <div className="ShowPercentage" id={isHovered ? "active" : "not-active"} style={{color: "white",backgroundImage: `linear-gradient(to right, ${first_color}, ${second_color})`,}}>
        <b>{percentage}%</b>
      </div>
    </section>
    </div>
    </>
  );
}

export default Barre;
