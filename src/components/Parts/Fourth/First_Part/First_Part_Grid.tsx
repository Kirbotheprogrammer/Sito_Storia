import "./Grid.css"
interface First_Part_GridProps{
    data: React.ReactNode
    description: String
}

function First_Part_Grid({data, description}: First_Part_GridProps){
    return(
        <>
        <li id="SingleData">
            <div className="Prison-Data-Wrapper">
                <p style={{alignItems: "end"}}>{data}</p>
                <p>{description}</p>
            </div>

        </li>
        </>
    )
}

export default First_Part_Grid