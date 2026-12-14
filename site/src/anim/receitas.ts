// os tipos gsap.* vêm do namespace global declarado pelo pacote gsap

// Receitas reveal e countUp portadas de ../../deck/js/recipes.js (mesmos padrões e mesmas opções),
// agora como ES module com tipos. Como no deck, cada receita recebe uma timeline e devolve a própria
// timeline, para encadear. O HTML já está no estado final: a receita só anima até ele.

type Timeline = gsap.core.Timeline
type Posicao = gsap.Position

export type OpcoesReveal = {
  y?: number
  scale?: number
  duration?: number
  ease?: string
  stagger?: number
  at?: Posicao
}

/** Entrada em cascata: aparece e sobe (autoAlpha + y). Padrão do deck: 0,7 s, power3.out, stagger 0,12. */
export function reveal(tl: Timeline, alvos: gsap.TweenTarget, o: OpcoesReveal = {}) {
  return tl.from(
    alvos,
    {
      autoAlpha: 0,
      y: o.y ?? 40,
      scale: o.scale ?? 1,
      duration: o.duration ?? 0.7,
      ease: o.ease ?? 'power3.out',
      stagger: o.stagger ?? 0.12,
    },
    o.at,
  )
}

export type OpcoesCountUp = {
  from?: number
  prefix?: string
  suffix?: string
  duration?: number
  decimals?: number
  ease?: string
  at?: Posicao
  /** formatação própria (ex.: preço em reais); substitui prefix, suffix e decimals */
  format?: (valor: number) => string
}

const inteiro = new Intl.NumberFormat('pt-BR')

/** Contador numérico formatado em pt-BR. Termina exatamente no texto final (o mesmo que está no HTML). */
export function countUp(tl: Timeline, el: Element, para: number, o: OpcoesCountUp = {}) {
  const fmt = o.decimals
    ? new Intl.NumberFormat('pt-BR', { minimumFractionDigits: o.decimals, maximumFractionDigits: o.decimals })
    : inteiro
  const texto = (v: number) =>
    o.format ? o.format(o.decimals ? v : Math.round(v)) : (o.prefix ?? '') + fmt.format(o.decimals ? v : Math.round(v)) + (o.suffix ?? '')
  const estado = { v: o.from ?? 0 }
  const desenhar = () => { el.textContent = texto(estado.v) }
  return tl.fromTo(
    estado,
    { v: o.from ?? 0 },
    { v: para, duration: o.duration ?? 1.6, ease: o.ease ?? 'power2.out', onStart: desenhar, onUpdate: desenhar, immediateRender: false },
    o.at,
  )
}
