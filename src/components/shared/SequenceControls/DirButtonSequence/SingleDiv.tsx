import type { ReactNode } from 'react'
import { TextContent } from '@/components/shared/text/TextContent/TextContent'
import "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSqc.css"

interface SingleDivProps {
    Title?: string
    children: ReactNode
}

function SingleDiv({ Title, children }: SingleDivProps) {
    return (
        <article className="SqcSingleContainer">
            {Title && <h3>{Title}</h3>}
            {typeof children === 'string' ? (
                <TextContent content={children} />
            ) : (
                children
            )}
        </article>
    )
}

export default SingleDiv
