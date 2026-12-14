import "@/pages/PrisonSystem/components/Fifth_part/DivWrapper.css"

interface DivWrapperProps{
    Title: string,
    children: React.ReactNode
}

function DivWrapper({Title, children}: DivWrapperProps){
return(
    <>
    <div className="DataDivWrapper">
        <h2>{Title}</h2>
        <p>{children}</p>
    </div>
    </>
)
}

export default DivWrapper