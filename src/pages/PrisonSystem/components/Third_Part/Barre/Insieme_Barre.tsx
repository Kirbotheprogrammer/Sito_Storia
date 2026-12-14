import Barre from "@/pages/PrisonSystem/components/Third_Part/Barre/Barre"
import "@/pages/PrisonSystem/components/Second_Part/Wrapper.css"

function InsiemeBarre(){
    return(<>
    <div className="Barre-Wrapper">
    <Barre percentage={76} first_color="#7A2E3A" second_color="#A33F4F" Title="Case Circondariali" description="Attesa giudizio / Pene brevi"/>
    <Barre percentage={24} first_color="#9A7428" second_color="#C59B48" Title="Case di Reclusione" description="Esecuzione pene definitive"/>
    <Barre percentage={14} first_color="#1E3246" second_color="#335577" Title="Istituti Penali per Minorenni (IPM)" description="Circuito minorile separato"/>
    </div>
    </>
    
    )
}

export default InsiemeBarre