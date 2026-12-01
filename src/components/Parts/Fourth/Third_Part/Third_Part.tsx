import "../Second_Part/Wrapper.css"
import InsiemeBarre from "./Barre/Insieme_Barre"
function ThirdPart(){
    return(
        <>
        <div className="Base-Wrapper" style={{height: "auto"}}>
        <h1>Articolazione dei 189 istituti penitenziari</h1>
        <div className="RelevantData-wrapper">
            <div className="BigNumber">
                <h1>189</h1>
            </div>
            <div className="RelevantData-Description">
            <p style={{margin: 0}}><b>Istituti penitenziari per adulti</b></p>
            <p style={{margin: 0}}>Affiancati sul territorio nazionale dagli Istituti Penali per i Minorenni (IPM).</p>
            </div>
        </div>
        <InsiemeBarre />
        </div>
        </>
    )
}

export default ThirdPart