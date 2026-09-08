import { useState } from 'react'

/**
 * Drop-in <img> replacement. If `src` fails to load (dead link, offline,
 * blocked network), it quietly swaps to a soft gradient placeholder
 * instead of showing a broken-image icon.
 */
export default function ImageWithFallback({ src, alt, className, style }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`${className || ''} img-fallback`}
        style={style}
        role="img"
        aria-label={alt}
      />
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
