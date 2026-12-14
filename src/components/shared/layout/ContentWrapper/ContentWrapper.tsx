import type { ReactNode } from 'react'
import './ContentWrapper.css'

interface WrapperProps {
    children: ReactNode
}

function ContentWrapper({ children }: WrapperProps) {
    return <section className="ThirdPartWrapper">{children}</section>
}

export default ContentWrapper
