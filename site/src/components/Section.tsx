import type { ReactNode } from 'react'

type Props = {
  id: string
  kicker: string
  titulo: string
  children: ReactNode
  className?: string
}

/** Seção padrão: rótulo pequeno (kicker), título em Fraunces e conteúdo. */
export function Section({ id, kicker, titulo, children, className = '' }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`scroll-mt-6 py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-accent md:text-sm">{kicker}</p>
        <h2 id={`${id}-titulo`} className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.015em] text-fg md:text-5xl">
          {titulo}
        </h2>
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  )
}
