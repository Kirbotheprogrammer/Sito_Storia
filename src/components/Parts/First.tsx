import "./First/First.css"
import first from "./First/txt_files/intro.txt?raw"
import second from "./First/txt_files/secondPart.txt?raw"
import third from "./First/txt_files/ThirdPart.txt?raw"
import Second_Part from "./First/Second_Part/Second_Part"
import FirstPartDiv from "./Fourth/First_Part/FirstPartDiv"
import First_Part from "./First/First_Part/First_Part"
import TablePyramid from "./First/Second_Part/table"
function First(){
return(
    <>
    <section className="Articles">
    <div>
    <FirstPartDiv Title="La giustizia nell’Antico Regime">
        <div className="FirstBeginWrapper">
        <p>{first}</p>
        </div>
    </FirstPartDiv>
    <span style={{display: "inline-block", paddingTop: "100px"}}></span>
    <div className="FirstSecondWrapper">
    <FirstPartDiv Title="1. Il particolarismo giuridico e la pluralità dei tribunali"><div style={{textAlign: "left"}}>{second}</div></FirstPartDiv>
    <span style={{display: "inline-block", paddingTop: "50px"}}></span>
    <First_Part />
    <span style={{display: "inline-block", paddingTop: "100px"}}></span>
    <FirstPartDiv Title="2. La disuguaglianza davanti alla legge"><div style={{textAlign: "left"}}>{third}</div></FirstPartDiv>
    <section className="PyramidGraph">
    <TablePyramid />
    <Second_Part />
    </section>
    </div>
    </div>
    </section>
    </>
)
}

export default First