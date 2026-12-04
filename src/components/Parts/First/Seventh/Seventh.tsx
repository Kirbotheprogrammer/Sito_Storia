import SeventhCard from "./SeventhCard"
import "./SeventhCard.css"
import FirstPartDiv from "../../Fourth/First_Part/FirstPartDiv"
import first from "../txt_files/CardFirstS.txt?raw"
import second from "../txt_files/CardSecondS.txt?raw"
import third from "../txt_files/CardThirdS.txt?raw"

function Seventh(){
    return(
        <>
        <FirstPartDiv Title="Dal riformismo illuminista al crollo dell’Antico Regime"><div style={{textAlign: "left"}}></div></FirstPartDiv>
        <div className="CardWrapperSeven">
            
        <SeventhCard year={1764} type="MANIFESTO" title="Dei delitti e delle pene">{first}</SeventhCard>
        <SeventhCard year={1786} type="PRIMATO MONDIALE" title="Codice Leopoldino">{second}</SeventhCard>
        <SeventhCard CustomColor="rgb(122 46 58)" year={1789} type="SVOLTA EPOCALE" title=" Rivoluzione francese">{third}</SeventhCard>
        </div>
        </>
    )
}

export default Seventh