import './MainPage.css'
import intro from "./1.txt?raw"

function MainPage(){
    return(
        <>
        <div className="MainPageHeader">
        <h1>Articoli 13 e 27 della Costituzione</h1>
        <p style={{textAlign: "left"}}>{intro}</p>
        </div>
        </>
    )
}

export default MainPage