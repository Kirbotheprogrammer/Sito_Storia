import "./Pyramid.css"

interface DivPyramidInfoProps{
    children: React.ReactNode
    id: number | null
    ideal_id: number
}

function DivPyramidInfo({children, id, ideal_id} : DivPyramidInfoProps){
    return(    
        <>
        <div className="DivPyramidInfo"data-active={Number(id) === ideal_id} data-tier={(ideal_id == 1) ? "clero" : (ideal_id == 2) ? "nobilta" : "terzo"}>
        <p>{children}</p>
        </div>
        </>
    )
}

export default DivPyramidInfo