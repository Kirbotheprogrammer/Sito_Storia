import SeventhPart from "./Seventh"
import '../../App.css'
import './Seventh.css'
import "../Parts/First/First.css"
import first from "./Seventh/Txt_Files/1.txt?raw"
import second from "./Seventh/Txt_Files/2.txt?raw"
import third from "./Seventh/Txt_Files/3.txt?raw"
import fourth from "./Seventh/Txt_Files/4.txt?raw"
import fifth from "./Seventh/Txt_Files/5.txt?raw"
import sixth from "./Seventh/Txt_Files/6.txt?raw"
import seventh from "./Seventh/Txt_Files/7.txt?raw"
import eighth from "./Seventh/Txt_Files/8.txt?raw"
import FirstPartDiv from "./Fourth/First_Part/FirstPartDiv"
import Wrapper from "./First/ThirdPartWrapper/ThirdPartWrapper"
import Card_Object from "./Fourth/Second_Part/Card_Object/Card-Object"
import FourthPart from "./Seventh/Fourth/FourthPart"
import Footer from "../Footer/Footer"
function Seventh_Real(){
    const listStyle: React.CSSProperties = {
  listStyle: "none",
  padding: 0,
  margin: "20px 0",
  display: "flex",
  flexDirection: "column",
  gap: "14px",
  maxWidth: "65ch",
};

const itemStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "flex-start",
  gap: "14px",
  padding: "16px 20px",
  backgroundColor: "#ffffff",
  border: "1px solid rgba(30, 50, 70, 0.14)",
  borderLeft: "4px solid #7a2e3a",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(30, 50, 70, 0.05)",
  color: "#1e293b",
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontSize: "1rem",
  lineHeight: 1.6,
};

const badgeStyle: React.CSSProperties = {
  flexShrink: 0,
  width: "26px",
  height: "26px",
  borderRadius: "50%",
  backgroundColor: "#1e3246",
  color: "#ffffff",
  fontSize: "0.85rem",
  fontWeight: 700,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginTop: "2px",
};
return(
<>
<section className="Articles">
<h1>La pena di morte nel mondo</h1>
    <Wrapper>
    <div className="WrapperChildren">
        <h1>Che cosa è la pena di morte?</h1>
        <p>{fourth}</p>
    </div>
</Wrapper>
<div>
<div className="WrapperChildren">
<FirstPartDiv Title="I Paesi in cui è ancora in vigore">
<p>{first}</p>
</FirstPartDiv>
</div>


<div className="WorldMapWapper">
    <SeventhPart />
</div>
</div>

    <section className="OtherData">
    <div className="Wrapper">
    <FirstPartDiv Title="Legislazione vs applicazione reale e moratorie">
    <p>{second}</p>
    </FirstPartDiv>
    </div>
    <div className="Wrapper">
    <FirstPartDiv Title="Solo reati militari o in tempo di guerra">
    <p>{third}</p>
    </FirstPartDiv>
    </div>
    </section>

    <Wrapper>
        <FirstPartDiv Title="Il numero delle esecuzioni nel mondo">
        <p>Secondo il rapporto di Amnesty International pubblicato il 18 maggio 2026 e relativo al 2025:</p>
        <div className="Card-Wrapper">
        <Card_Object Id="2.707+" Description="Almeno 2.707 persone sono state giustiziate in 17 Paesi."></Card_Object>
        <Card_Object Id="2.334+" Description="Almeno 2.334 nuove condanne a morte sono state registrate in 48 Paesi."></Card_Object>
        <Card_Object Id="25.508+" Description="Alla fine del 2025, almeno 25.508 persone risultavano condannate a morte in tutto il mondo."></Card_Object>
        </div>
        </FirstPartDiv>
    </Wrapper>
    <Wrapper>
        <FirstPartDiv Title="La situazione nei diversi continenti">
        <p>La pena di morte non è distribuita in modo uniforme nel mondo. </p>
        <FourthPart />
        </FirstPartDiv>

    </Wrapper>

    <Wrapper>
        <FirstPartDiv Title="Il diritto internazionale">
            <p>{fifth}</p>
            <h2>Garanzie previste dal diritto internazionale</h2>
        <ul style={listStyle}>
        <li style={itemStyle}>
            <span style={badgeStyle}>1</span>
            <span>Non si può condannare a morte una persona per un reato commesso quando aveva meno di 18 anni.</span>
        </li>
        <li style={itemStyle}>
            <span style={badgeStyle}>2</span>
            <span>Non si possono eseguire condanne a morte su donne incinte.</span>
        </li>
        <li style={itemStyle}>
            <span style={badgeStyle}>3</span>
            <span>Le persone condannate hanno il diritto di chiedere la grazia o la commutazione della pena, cioè la sostituzione con una punizione meno grave.</span>
        </li>
        </ul>        
    <Footer color="rgb(122 46 58)" title="Violazioni segnalate nel 2025">{sixth}</Footer>
        </FirstPartDiv>
    </Wrapper>

    <Wrapper>
        <FirstPartDiv Title="Argomenti a favore e contrari">
        <p style={{fontSize: "20px"}}>La pena di morte è un argomento molto discusso e presenta opinioni differenti.</p>
        <div className="Card-Wrapper" id="increase">
        <Card_Object Id="Chi è a favore" Description={seventh}></Card_Object>
        <Card_Object Id="Chi è contrario" Description={eighth}></Card_Object>
        </div>
        </FirstPartDiv>
    </Wrapper>
</section>

</>
)

}    

export default Seventh_Real