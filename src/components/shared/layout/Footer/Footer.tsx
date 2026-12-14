import type { ReactNode } from 'react'
import "@/components/shared/layout/Footer/Footer.css"
import { TextContent } from '@/components/shared/text/TextContent/TextContent'

interface FooterProps{
    title?: string
    color: string
    children?: ReactNode
}

function Footer({color, children, title} : FooterProps){
return(
    <aside className="FooterDiv" style={{borderLeft: `4px solid ${color}`}}>
        {title && (
            <header className="FooterDiv-header">
                <h3 style={{ color }}>{title}</h3>
            </header>
        )}
        {typeof children === 'string' ? (
            <TextContent content={children} />
        ) : (
            children
        )}
    </aside>
)
}

export default Footer