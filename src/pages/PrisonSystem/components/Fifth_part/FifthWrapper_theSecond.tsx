import "@/pages/PrisonSystem/components/Fifth_part/Fifth.css"
import DivWrapper from "@/pages/PrisonSystem/components/Fifth_part/DivWrapper"
import DonutDisplayer from "@/pages/PrisonSystem/components/Fifth_part/DonutDisplayer/DonutDisplayer"
function FifthWrapperTheSecond(){
    return(
        <>
        <section className="FirstHeader">
        <div className="Base-Wrapper">
        <h2>Incidenza sulla popolazione detenuta</h2>
        <div className="DonutDisplayer">
            <DonutDisplayer value={20} color="#7A2E3A"> Autolesionismo (circa 1 detenuto su 5)</DonutDisplayer>
            <DonutDisplayer value={10} color="#1E3246"> Diagnosi psichiatrica grave</DonutDisplayer>
        </div>
        <div className="Wrapping-Text">
        <DivWrapper Title=">80">Suicidi in carcere registrati nel 2025</DivWrapper>
        <hr className="wrapping-divider" />
        <DivWrapper Title="Decine">Suicidi già registrati nei primi mesi del 2026</DivWrapper>
        </div>
        </div>
        </section>
        </>
    )
}

export default FifthWrapperTheSecond