import "./SingleLine.css"

interface SingleLineDataProps{
    color: string
    children: React.ReactNode
    title: string
    article: string
}


function SingleLineData({color, children, title, article}: SingleLineDataProps){
    return(
        <>
        <div className="BorderLine" style={{borderLeft: `4px solid ${color}`}}>
        <h4 style={{padding: 0, margin: 0, color: "#7A2E3A"}}>{article}</h4>
        <p style={{padding: 0, margin: 0}}><b>{title}</b></p>
        <p style={{padding: 0, margin: 0}}>{children}</p>
        </div>
        </>
    )
}

export default SingleLineData