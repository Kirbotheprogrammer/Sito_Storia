import type { ReactNode } from 'react'
import { FormattedText } from '@/components/shared/text/TextContent/TextContent'
import '@/components/shared/SequenceControls/SecondButton/SecondButton.css'

interface SecondButtonProps {
    id: string
    real_id: number
    Title?: string
    Description?: ReactNode
    onClick: () => void
    id_active: number
}

function SecondButton({
    id,
    Title,
    Description,
    onClick,
    id_active,
    real_id,
}: SecondButtonProps) {
    const state = id_active === real_id ? 'active' : 'not-active'

    return (
        <button
            type="button"
            onClick={onClick}
            className="SecondButton-wrapper"
            data-state={state}
            aria-pressed={state === 'active'}
        >
            <span className="SecondButton-id" data-state={state}>
                <span>{id}</span>
            </span>
            <span className="SecondButton-Content" data-state={state}>
                {Title && <span className="SecondButton-title">{Title}</span>}
                {Description && (
                    <span className="SecondButton-description">
                        <FormattedText content={Description} />
                    </span>
                )}
            </span>
        </button>
    )
}

export default SecondButton