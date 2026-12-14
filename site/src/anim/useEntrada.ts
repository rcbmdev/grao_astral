import { type RefObject, useLayoutEffect } from 'react'
import { COM_MOVIMENTO, gsap } from './gsap'

/**
 * Animação de entrada de uma seção ao rolar: monta a timeline uma vez, que toca quando a seção chega a
 * 80% da tela e não volta (texto que já apareceu não sai). Só roda sem movimento reduzido; com ele,
 * nada é criado e o HTML (estado final) fica como está. Ao desmontar, tudo é revertido.
 * `restaurar` devolve o texto original dos elementos que a animação reescreve (os contadores).
 */
export function useEntrada(
  ref: RefObject<HTMLElement | null>,
  montar: (tl: gsap.core.Timeline, q: (s: string) => HTMLElement[]) => void,
) {
  useLayoutEffect(() => {
    const raiz = ref.current
    if (!raiz) return
    const textos = new Map<Element, string | null>()
    const mm = gsap.matchMedia(raiz)
    mm.add(COM_MOVIMENTO, () => {
      const q = (s: string) => gsap.utils.toArray<HTMLElement>(raiz.querySelectorAll(s))
      q('[data-conta]').forEach(el => textos.set(el, el.textContent))
      const tl = gsap.timeline({ scrollTrigger: { trigger: raiz, start: 'top 80%', toggleActions: 'play none none none' } })
      montar(tl, q)
      return () => textos.forEach((t, el) => { el.textContent = t })
    })
    return () => mm.revert()
  }, [ref, montar])
}
