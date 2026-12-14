import type { ReactNode, Dispatch, SetStateAction } from 'react'
import "@/pages/Constitution/components/Article/Single_Article.css"

interface Single_ArticleProps {
    id: number
    children: ReactNode
    function_id: Dispatch<SetStateAction<number>>
    functional_id: number
}

function Single_Article({ id, children, function_id, functional_id }: Single_ArticleProps) {
    const isActive = functional_id === id

    return (
        <button
            type="button"
            className="Comma"
            data-state={isActive ? 'active' : 'not-active'}
            aria-pressed={isActive}
            onClick={() => function_id(id)}
        >
            <span className="Comma-number">Comma {id}</span>
            <span className="Comma-text">{children}</span>
        </button>
    )
}

export default Single_Article