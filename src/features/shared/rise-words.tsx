import type { CSSProperties } from 'react'

interface RiseWordsProps {
  text: string
  /** Delay offset (in steps of ~55ms) before the first word starts. */
  offset?: number
}

/**
 * Splits a heading into words that rise with blur (showcase-only motion).
 * The full text stays available to assistive tech through a visually hidden copy.
 */
export function RiseWords({ text, offset = 0 }: RiseWordsProps) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, index) => (
          <span key={`${word}-${index}`}>
            <span className="hero-word" style={{ '--i': index + offset } as CSSProperties}>{word}</span>{' '}
          </span>
        ))}
      </span>
    </>
  )
}
