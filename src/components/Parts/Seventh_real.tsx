import SeventhPart from "./Seventh"
import '../../App.css'
import first from "./Seventh/Txt_Files/1.txt?raw"
import FirstPartDiv from "./Fourth/First_Part/FirstPartDiv"
function Seventh_Real(){
return(
<>
<section className="Articles">
<div>
<FirstPartDiv Title="1. La pena di morte nel mondo"><div style={{textAlign: "left"}}>{first}</div></FirstPartDiv>
<div className="WorldMapWapper">
    <SeventhPart />
</div>
</div>
</section>
</>
)

}    

export default Seventh_Real