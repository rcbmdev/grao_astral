import { empresas } from '../content'
import { Section } from '../components/Section'
import { Todo } from '../components/Todo'

/** 5 · Para empresas: plano Escritório e os dois públicos B2B (escritórios e cafeterias). */
export function Empresas() {
  return (
    <Section id="empresas" kicker={empresas.kicker} titulo={empresas.titulo}>
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="rounded-3xl bg-accent-2 p-8 text-surface md:p-10">
          <h3 className="text-3xl font-semibold">{empresas.plano.nome}</h3>
          <ul className="mt-6 space-y-3 text-lg">
            {empresas.plano.itens.map(item => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-accent-fill" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 border-t border-surface/30 pt-6 font-semibold">{empresas.plano.preco}</p>
        </div>
        <div className="flex flex-col gap-8">
          {empresas.publicos.map(p => (
            <div key={p.titulo}>
              <h3 className="text-2xl font-semibold text-fg">{p.titulo}</h3>
              <p className="mt-2 text-lg leading-relaxed text-fg-muted">{p.texto}</p>
            </div>
          ))}
          <blockquote className="border-l-2 border-accent-fill pl-4 font-display text-xl leading-snug text-fg">
            {empresas.visao}
          </blockquote>
          <div><Todo>{empresas.contato}</Todo></div>
        </div>
      </div>
    </Section>
  )
}
