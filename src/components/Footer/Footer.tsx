import "./Footer.css"

interface FooterProps{
    title?: string
    color: string
    children?: React.ReactNode
}

function Footer({color, children, title} : FooterProps){
return(
    <>
    <div className="FooterDiv" style={{borderLeft: `4px solid ${color}`}}>
        <p>
            <b style={{ color }}>{title}</b> {children}
        </p>
    </div>
    </>
)
}

export default Footer