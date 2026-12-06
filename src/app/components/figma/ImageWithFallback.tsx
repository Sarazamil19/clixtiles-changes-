import { useState, type ImgHTMLAttributes } from 'react'

/** Shows a soft brand placeholder if an image fails to load. */
export function ImageWithFallback(props: ImgHTMLAttributes<HTMLImageElement>) {
  const [didError, setDidError] = useState(false)
  const { src, alt, style, className, ...rest } = props

  if (didError) {
    return (
      <div
        className={`flex items-center justify-center bg-clix-orange-tint/50 text-center ${className ?? ''}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <span className="px-3 text-xs font-semibold text-clix-muted">{alt || 'Image coming soon'}</span>
      </div>
    )
  }

  return <img src={src} alt={alt} className={className} style={style} loading="lazy" {...rest} onError={() => setDidError(true)} />
}
