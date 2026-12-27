import { useState } from 'react'
import { LuCookingPot } from 'react-icons/lu'

import './RecipeImage.scss'

type Props = {
    src?: string
    alt: string
    className?: string
}

// Some recipes have no photo, or a link to one that doesn't exist. Those get a drawing of a pan.
function RecipeImage({ src, alt, className = '' }: Props) {
    const [failedSrc, setFailedSrc] = useState<string>()

    if (!src || src === failedSrc) {
        return (
            <div className={`recipe-image-placeholder ${className}`} role='img' aria-label={alt}>
                <LuCookingPot aria-hidden />
            </div>
        )
    }

    return <img src={src} alt={alt} className={className} onError={() => setFailedSrc(src)} />
}

export default RecipeImage
