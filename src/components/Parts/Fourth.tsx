import '../../App.css'
import First_Part from './Fourth/First_Part/First_Part'
import SecondPart from './Fourth/Second_Part/Second_Part'
import Fourth_Part from './Fourth/Fourth_Part/Fourth_Part'
import Fifth_part from './Fourth/Fifth_part/Fifth'

function Fourth(){
    return(
        <>
        <section className="Articles">
        <First_Part />
        <SecondPart />
        <hr style={{width: "100%"}}></hr>
        <div style={{gap: "50px", display: "grid"}}>
        <h1>Le principali criticità attuali</h1>
        <Fourth_Part />
        <Fifth_part />
        </div>
        </section>
        </>
    )
}

export default Fourth