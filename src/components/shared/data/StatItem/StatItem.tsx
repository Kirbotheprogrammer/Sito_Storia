import type { ReactNode } from 'react'
import { FormattedText } from '@/components/shared/text/TextContent/TextContent'
import './StatItem.css'

interface StatItemProps {
    value: ReactNode
    label: string
}

function StatItem({ value, label }: StatItemProps) {
    return (
        <li className="stat-item">
            <div className="stat-item__content">
                <div className="stat-item__value">{value}</div>
                <p><FormattedText content={label} /></p>
            </div>
        </li>
    )
}

export default StatItem