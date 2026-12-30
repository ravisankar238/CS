import katex from 'katex'

interface MathTextProps {
  latex: string
  display?: boolean
}

export function MathText({ latex, display = false }: MathTextProps) {
  const html = katex.renderToString(latex, {
    throwOnError: false,
    displayMode: display,
  })
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}
