import type { ReactNode } from 'react'
import "@/pages/PrisonSystem/components/Fifth_part/SingleLine.css"

interface SingleLineDataProps{
    color: string
    children: ReactNode
    title: string
    article: string
}


function SingleLineData({color, children, title, article}: SingleLineDataProps){
    return(
        <>
        <div className="BorderLine" style={{borderLeft: `4px solid ${color}`}}>
        <h4>{article}</h4>
        <p><b>{title}</b></p>
        <p>{children}</p>
        </div>
        </>
    )
}

export default SingleLineData