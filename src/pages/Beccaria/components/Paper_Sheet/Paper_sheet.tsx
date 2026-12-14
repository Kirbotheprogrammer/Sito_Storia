import type { ReactNode } from 'react'
import paper_img from '@/assets/Paper.png'
import { TextContent } from '@/components/shared/text/TextContent/TextContent'
import '@/pages/Beccaria/components/Paper_Sheet/Paper_Sheet.css'

interface PaperProps {
    Title: string
    children: ReactNode
    id?: string
}

function Paper({ Title, children, id }: PaperProps) {
    return (
        <article id={id} className="SinglePaper">
            <img src={paper_img} className="ImgInPaper" alt="" aria-hidden="true" />
            <div className="Paragraph">
                <h2 className="PaperTitle">{Title}</h2>
                {typeof children === 'string' ? (
                    <TextContent content={children} className="PInPaper" />
                ) : (
                    <div className="PInPaper">{children}</div>
                )}
            </div>
        </article>
    )
}

export default Paper;
