import { lazy, Suspense } from 'react'
import { inicio } from '../content'

// O three.js vem num arquivo à parte, carregado depois do texto: o hero aparece sem esperar o 3D.
const CenaPacote = lazy(() => import('../three/CenaPacote'))

/** 1 · Início: a frase da marca, o que a empresa faz e o pacote em 3D. */
export function Inicio() {
  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="py-14 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:px-8">
        <div>
          <p className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-accent md:text-sm">{inicio.kicker}</p>
          <h1 id="inicio-titulo" className="mt-4 text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-fg md:text-7xl">
            {inicio.titulo}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted md:text-xl">{inicio.texto}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={inicio.ctaPrincipal.href} className="rounded-full bg-accent px-6 py-3 font-semibold text-surface">
              {inicio.ctaPrincipal.label}
            </a>
            <a href={inicio.ctaSecundario.href} className="rounded-full border border-fg px-6 py-3 font-semibold text-fg">
              {inicio.ctaSecundario.label}
            </a>
          </div>
          <p className="mt-10 max-w-md border-l-2 border-accent-fill pl-4 text-sm leading-relaxed text-fg-muted">
            <span className="font-semibold text-fg">Nossa missão:</span> {inicio.missao}
          </p>
        </div>
        <Suspense fallback={<div className="aspect-square w-full" />}>
          <CenaPacote />
        </Suspense>
      </div>
    </section>
  )
}
