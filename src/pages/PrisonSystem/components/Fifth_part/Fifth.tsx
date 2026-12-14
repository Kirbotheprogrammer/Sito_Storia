import "@/pages/PrisonSystem/components/Fifth_part/Fifth.css"
import FifthWrapper from "@/pages/PrisonSystem/components/Fifth_part/FifthWrapper"
import FifthWrapperTheSecond from "@/pages/PrisonSystem/components/Fifth_part/FifthWrapper_theSecond"
import Single_DataWrapper from "@/pages/PrisonSystem/components/Fifth_part/Single_DataWrapper"
function Fifth_part(){
return(
    <>
    <section className="GraphPart-Wrapper">
        <FifthWrapper />
        <FifthWrapperTheSecond />
        <Single_DataWrapper />
    </section>
    </>
)
}

export default Fifth_part