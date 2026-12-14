import { marca, nav } from '../content'

export function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-5 md:px-8">
        {/* sem logo: o brief descreve um grão em linha única, mas o arquivo ainda não existe */}
        <a href="#inicio" className="font-display text-2xl font-semibold tracking-[-0.015em] text-fg">
          {marca.nome}
        </a>
        <nav aria-label="Seções da página" className="hidden md:block">
          <ul className="flex gap-8 text-sm font-medium text-fg-muted">
            {nav.map(item => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-fg">{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#planos" className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-surface md:hidden">
          Planos
        </a>
      </div>
    </header>
  )
}
