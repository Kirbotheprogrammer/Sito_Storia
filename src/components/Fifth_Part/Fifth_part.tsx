import FirstPartDiv from "../Parts/Fourth/First_Part/FirstPartDiv"
import Comparisions from "../Comparisions/Comparisions"
import Data from "./Data.json"
export default function Fifth_part(){
return(
    <>
    <section className="Articles">
        <div>
        <FirstPartDiv Title="La moratoria del 2007 dell'Assemblea generale delle Nazioni Unite">test</FirstPartDiv>
        <Comparisions IdealTitle="ciao" Anno="18 dicembre 2007" Ente="Onu" data={Data} />
        </div>
    </section>
    </>
)
}
