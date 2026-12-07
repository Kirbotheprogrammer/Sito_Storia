import "./Graduatory.css"
import { useState } from "react";

interface GraduatoriaProps{
    Data: Array<Number>
}

const coloriBase = [
  "rgb(5, 150, 105)",   
  "rgb(225, 29, 72)",   
  "rgb(251, 191, 36)",  
];

function getColore(index: number): string {
  if (index < coloriBase.length) {
    return coloriBase[index];
  }
const tonalita = Math.round(((index - coloriBase.length + 1) * 137.508) % 360);
  return `hsl(${tonalita}, 70%, 50%)`;
}

function calcolaPercentuali(valori: number[]): number[] {
  const totale = valori.reduce((acc, v) => acc + v, 0);
  if (totale === 0) return valori.map(() => 0);

  const dati = valori.map((v, index) => {
    const esatto = (v / totale) * 100;
    const intero = Math.floor(esatto);
    return { index, intero, resto: esatto - intero };
  });

  const differenza = 100 - dati.reduce((acc, item) => acc + item.intero, 0);
  const ordinati = [...dati].sort((a, b) => b.resto - a.resto);

  for (let i = 0; i < differenza; i++) {
    ordinati[i].intero += 1;
  }

  return ordinati
    .sort((a, b) => a.index - b.index)
    .map((item) => item.intero);
}

function Fill({Data}: GraduatoriaProps){
    const percentuali = calcolaPercentuali(Data);
    const [isHovered, setIsHovered] = useState(false);

return(
    <>
    {Data.map((value, index) => {
    {console.log(value)}
    {value = Math.floor((value/Data.length)*100)} 
    return(
        <>
        <div style={{width: `${percentuali[index]}%`, backgroundColor: `${getColore(index)}`, transition: "all 0.2s ease-in-out"}}>
        </div>
        </>
        );
    })}
    </>
);
}

export default function Graduatoria({Data}: GraduatoriaProps){
    return(
        <>
        <div className="Graduatory">
        {Fill({Data})}
        </div>
        </>
    )
}