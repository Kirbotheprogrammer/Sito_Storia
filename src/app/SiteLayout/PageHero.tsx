import type { ReactNode } from 'react'
import Image from '@/components/shared/media/Image/Image'
import { TextContent } from '@/components/shared/text/TextContent/TextContent'
import '@/app/SiteLayout/PageHero.css'

interface PageHeroProps {
  title: string
  description: string
  imageAlt: string
  eyebrow?: string
  image?: string
  className?: string
  children?: ReactNode
}

function PageHero({
  title,
  description,
  imageAlt,
  eyebrow,
  image,
  className,
  children,
}: PageHeroProps) {
  return (
    <header className={['page-hero', className].filter(Boolean).join(' ')}>
      <div className="page-hero__copy">
        {eyebrow && <p className="page-hero__eyebrow">{eyebrow}</p>}
        <h1 className="page-hero__title" id="page-hero-title">{title}</h1>
        <TextContent content={description} className="page-hero__description" />
        {children && <div className="page-hero__details">{children}</div>}
      </div>
      <div className="page-hero__media">
        <Image img={image} alt={imageAlt} className="page-hero__image" />
      </div>
    </header>
  )
}

export default PageHero
