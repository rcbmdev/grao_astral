import { perguntas } from '../content'
import { Section } from '../components/Section'

/** 7 · Perguntas frequentes: <details> nativo, sem JavaScript e sem animação. */
export function Perguntas() {
  return (
    <Section id="perguntas" kicker={perguntas.kicker} titulo={perguntas.titulo}>
      <div className="max-w-3xl divide-y divide-line border-y border-line">
        {perguntas.itens.map((item, i) => (
          <details key={item.pergunta} open={i === 0} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-fg md:text-xl">
              {item.pergunta}
              <span aria-hidden="true" className="font-display text-2xl text-accent group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-fg-muted">{item.resposta}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
