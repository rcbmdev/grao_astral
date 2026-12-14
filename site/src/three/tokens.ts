// Lê as cores do tokens.css em tempo de execução: a cena 3D não tem nenhuma cor própria.
// (O tokens.css já está carregado pelo main.tsx quando a cena monta.)
const NOMES = ['bg', 'bg-2', 'surface', 'line', 'fg', 'fg-muted', 'fg-dim', 'accent', 'accent-fill'] as const
export type Token = (typeof NOMES)[number]

export function lerTokens(): Record<Token, string> {
  const css = getComputedStyle(document.documentElement)
  return Object.fromEntries(NOMES.map(n => [n, css.getPropertyValue(`--${n}`).trim()])) as Record<Token, string>
}

/** Família da fonte do token (ex.: '"Fraunces Variable", Georgia, serif'), para desenhar no canvas. */
export function fonteDoToken(nome: 'font-display' | 'font-sans'): string {
  return getComputedStyle(document.documentElement).getPropertyValue(`--${nome}`).trim()
}
