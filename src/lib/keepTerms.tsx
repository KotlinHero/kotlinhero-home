import type { ReactNode } from 'react'

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * 把文案里的技术名词包成不换行的 span，避免 "Spring / Boot"、"AI / Agent" 这类断法。
 * 只在展示型的大字号文案里用，正文不必。
 */
export function keepTerms(text: string, terms: string[]): ReactNode[] {
  if (terms.length === 0) {
    return [text]
  }

  const pattern = new RegExp('(' + terms.map(escapeRegExp).join('|') + ')', 'g')

  return text.split(pattern).map((part, index) =>
    terms.includes(part) ? (
      <span className="whitespace-nowrap" key={index}>
        {part}
      </span>
    ) : (
      part
    ),
  )
}
