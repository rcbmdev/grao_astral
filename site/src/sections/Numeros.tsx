import { numeros } from '../content'
import { Section } from '../components/Section'

/** 6 · Números públicos da empresa (receita, ticket e churn ficam de fora: são internos). */
export function Numeros() {
  return (
    <Section id="numeros" kicker={numeros.kicker} titulo={numeros.titulo} className="bg-bg-2">
      <dl className="grid gap-5 sm:grid-cols-3">
        {numeros.itens.map(n => (
          <div key={n.rotulo} className="flex flex-col-reverse gap-2 rounded-2xl border border-line bg-surface p-7">
            <dt className="text-fg-muted">{n.rotulo}</dt>
            <dd className="font-display text-6xl font-semibold tracking-[-0.02em] text-accent">{n.valor}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
