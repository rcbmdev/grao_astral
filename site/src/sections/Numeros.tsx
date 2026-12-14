import { useRef } from 'react'
import { countUp, reveal } from '../anim/receitas'
import { useEntrada } from '../anim/useEntrada'
import { numeros } from '../content'
import { Section } from '../components/Section'

// cartões sobem em cascata e as contagens sobem até o número do brief. O ano (2023) só aparece:
// contar um ano não diz nada, e em pt-BR ele viraria "2.023" no meio da contagem.
const animar: Parameters<typeof useEntrada>[1] = (tl, q) => {
  reveal(tl, q('[data-cartao]'))
  q('[data-conta]').forEach((el, i) => countUp(tl, el, Number(el.dataset.conta), { at: 0.15 + i * 0.12 }))
}

/** 6 · Números públicos da empresa (receita, ticket e churn ficam de fora: são internos). */
export function Numeros() {
  const lista = useRef<HTMLDListElement>(null)
  useEntrada(lista, animar)
  return (
    <Section id="numeros" kicker={numeros.kicker} titulo={numeros.titulo} className="bg-bg-2">
      <dl ref={lista} className="grid gap-5 sm:grid-cols-3">
        {numeros.itens.map(n => (
          <div key={n.rotulo} data-cartao className="flex flex-col-reverse gap-2 rounded-2xl border border-line bg-surface p-7">
            <dt className="text-fg-muted">{n.rotulo}</dt>
            <dd
              data-conta={n.contar ? n.valor.replace(/\./g, '') : undefined}
              className="font-display text-6xl font-semibold tracking-[-0.02em] text-accent tabular-nums"
            >
              {n.valor}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
