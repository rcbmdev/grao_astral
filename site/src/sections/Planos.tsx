import { useRef } from 'react'
import { countUp, reveal } from '../anim/receitas'
import { useEntrada } from '../anim/useEntrada'
import { brl, planos } from '../content'
import { Section } from '../components/Section'
import { Todo } from '../components/Todo'

// cartões sobem em cascata e os preços contam de zero até o valor do brief (que já está no HTML)
const animar: Parameters<typeof useEntrada>[1] = (tl, q) => {
  reveal(tl, q('[data-cartao]'))
  q('[data-conta]').forEach((el, i) => countUp(tl, el, Number(el.dataset.conta), { at: 0.15 + i * 0.12, format: brl }))
}

/** 4 · Planos de assinatura (B2C), com os preços do brief. */
export function Planos() {
  const lista = useRef<HTMLUListElement>(null)
  useEntrada(lista, animar)
  return (
    <Section id="planos" kicker={planos.kicker} titulo={planos.titulo} className="bg-bg-2">
      <ul ref={lista} className="grid gap-5 md:grid-cols-3">
        {planos.itens.map(plano => (
          <li key={plano.nome} data-cartao className="flex flex-col rounded-2xl border border-line bg-surface p-7 shadow-card">
            <h3 className="text-2xl font-semibold text-fg">{plano.nome}</h3>
            <p className="mt-2 text-fg-muted">{plano.conteudo}</p>
            <p className="mt-auto flex items-baseline gap-1 pt-8">
              <span data-conta={plano.preco} className="font-display text-5xl font-semibold text-accent tabular-nums">{brl(plano.preco)}</span>
              <span className="text-fg-muted">/mês</span>
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-fg-muted">{planos.todos}</p>
      <div className="mt-5"><Todo>{planos.assinar}</Todo></div>
    </Section>
  )
}
