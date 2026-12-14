import First_Part from '@/pages/PrisonSystem/components/First_Part/First_Part'
import SecondPart from '@/pages/PrisonSystem/components/Second_Part/Second_Part'
import Fourth_Part from '@/pages/PrisonSystem/components/Fourth_Part/Fourth_Part'
import Fifth_part from '@/pages/PrisonSystem/components/Fifth_part/Fifth'
import SectionHeader from '@/components/shared/layout/SectionHeader/SectionHeader'
import './PrisonSystemPage.css'

function Fourth(){
    return(
        <>
        <section className="Articles prison-system-page">
        <First_Part />
        <SecondPart />
        <hr />
        <div className="current-issues">
        <SectionHeader title="Le principali criticità attuali" level={2} />
        <Fourth_Part />
        <Fifth_part />
        </div>
        </section>
        </>
    )
}

export default Fourth