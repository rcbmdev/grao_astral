import { valores } from '../content'
import { Section } from '../components/Section'

/** 3 · Valores: rastreabilidade, frescor e relação justa. */
export function Valores() {
  return (
    <Section id="valores" kicker={valores.kicker} titulo={valores.titulo}>
      <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
        {valores.itens.map(item => (
          <li key={item.titulo} className="border-t-2 border-accent-fill pt-6">
            <h3 className="text-2xl font-semibold text-fg">{item.titulo}</h3>
            <p className="mt-3 text-lg leading-relaxed text-fg-muted">{item.texto}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
