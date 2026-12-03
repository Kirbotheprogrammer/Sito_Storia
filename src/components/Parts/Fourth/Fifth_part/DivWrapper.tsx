import "./DivWrapper.css"

interface DivWrapperProps{
    Title: string,
    children: React.ReactNode
}

function DivWrapper({Title, children}: DivWrapperProps){
return(
    <>
    <div className="DataDivWrapper">
        <h1 style={{color: "#E2BE73", margin: 0}}>{Title}</h1>
        <p style={{color: "#FFFFFF", margin: 0}}>{children}</p>
    </div>
    </>
)
}

export default DivWrapper