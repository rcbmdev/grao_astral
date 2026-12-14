import { marca, rodape } from '../content'
import { Todo } from './Todo'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-display text-2xl font-semibold text-fg">{marca.nomeCompleto}</p>
          <p className="mt-2 text-sm text-fg-muted">
            Torrefação em {marca.cidade}, desde {marca.fundacao}.
          </p>
          <div className="mt-4"><Todo>{rodape.contato}</Todo></div>
        </div>
        <p className="text-xs text-fg-dim">{rodape.aviso}</p>
      </div>
    </footer>
  )
}
