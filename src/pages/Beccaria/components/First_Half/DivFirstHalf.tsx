import Separator from '@/assets/separator.png'
import '@/pages/Beccaria/components/First_Half/First_Half.css'
import { TextContent } from '@/components/shared/text/TextContent/TextContent'
import type { ReactNode } from 'react'

interface DivFirstHalfProps {
    children?: ReactNode;
    Title?: string;
    Description?: string;
    }

function DivFirstHalf({ children, Title, Description }: DivFirstHalfProps) {
  return (
    <>
    <div className='Description'>
    <header className="Description-header">
      <h3 className="Description-title">{Title}</h3>
      <h2 className="Description-subtitle">{Description}</h2>
    </header>
    <img className="Description-separator" src={Separator} alt="" />
    {typeof children === 'string' ? (
      <TextContent content={children} className="Description-content" />
    ) : (
      <div className="Description-content">{children}</div>
    )}
    </div>
    </>
    )
}

export default DivFirstHalf