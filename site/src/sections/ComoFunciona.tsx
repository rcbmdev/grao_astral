import { comoFunciona } from '../content'
import { Section } from '../components/Section'

/** 2 · Como funciona: o caminho do café, em ordem. */
export function ComoFunciona() {
  return (
    <Section id="como-funciona" kicker={comoFunciona.kicker} titulo={comoFunciona.titulo} className="bg-bg-2">
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {comoFunciona.etapas.map((etapa, i) => (
          <li key={etapa.titulo} className="rounded-2xl border border-line bg-surface p-6">
            <span className="font-display text-3xl font-semibold text-accent">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-4 text-xl font-semibold text-fg">{etapa.titulo}</h3>
            <p className="mt-2 leading-relaxed text-fg-muted">{etapa.texto}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
