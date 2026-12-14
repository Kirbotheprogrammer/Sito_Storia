import "@/pages/OldRegime/components/SixthPart/LeftPart.css"

interface DivLeftProps{
    children: React.ReactNode
}

function DivLeft({children} : DivLeftProps){
    return(
        <>
        <div className="LeftHeader">
        <p>{children}</p>
        </div>
        </>
    )
}

export default DivLeft