import "./DirButtonSqc.css"

interface SingleDivProps{
    Title: String,
    children: React.ReactNode
}

function SingleDiv({Title, children} : SingleDivProps){
  return(
    <>
    <div className="SqcTextContainer">
        <div className="SqcSingleContainer">
        <h3>{Title}</h3>
        <p>{children}</p>
        </div>
    </div>
    </>
    )
}

export default SingleDiv
