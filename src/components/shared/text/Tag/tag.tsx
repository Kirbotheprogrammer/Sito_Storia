import type { ReactNode } from 'react'
import '@/components/shared/text/Tag/tag.css'

interface TagProps {
  children: ReactNode
  id?: string
  icon?: ReactNode
}

export default function Tag({ children, id, icon }: TagProps) {
  return (
    <span className="tag" id={id}>
      {icon}
      {children}
    </span>
  )
}