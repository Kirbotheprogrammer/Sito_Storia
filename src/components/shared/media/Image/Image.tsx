import { useState } from 'react'
import Icon from '@/components/shared/media/Icon/Icon'
import '@/components/shared/media/Image/img.css'

interface ImageProps {
    img?: string
    alt?: string
    className?: string
}

function Image({ img, alt = '', className }: ImageProps) {
    const [active, setActive] = useState(false)

    const imageClassName = ['SingleImg-Wrap', className].filter(Boolean).join(' ')

    if (!img) {
        return (
            <figure className={['ImagePlaceholder', className].filter(Boolean).join(' ')}>
                <Icon name="image" size={30} />
                <figcaption>{alt || 'Spazio riservato per un’immagine'}</figcaption>
            </figure>
        )
    }

    return (
        <>
            <button
                type="button"
                className="ImageTrigger"
                aria-label={alt ? `Ingrandisci: ${alt}` : 'Ingrandisci immagine'}
                aria-haspopup="dialog"
                onClick={() => setActive(true)}
            >
                <img className={imageClassName} src={img} alt={alt} />
            </button>

            <div
                className="Wrapper-Giant"
                data-state={active ? 'active' : 'inactive'}
                role="dialog"
                aria-modal="true"
                aria-label={alt || 'Immagine ingrandita'}
                tabIndex={-1}
                onKeyDown={(event) => {
                    if (event.key === 'Escape') setActive(false)
                }}
            >
                <button
                    type="button"
                    className="topbar-Image"
                    aria-label="Chiudi immagine"
                    onClick={() => setActive(false)}
                >
                    <span aria-hidden="true">×</span>
                </button>
                <img src={img} alt={alt} />
                {alt && (
                    <div className="downbar-Image">
                        <p>{alt}</p>
                    </div>
                )}
            </div>
        </>
    )
}

export default Image



