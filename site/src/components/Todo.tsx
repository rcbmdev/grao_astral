/** Marcador de informação que ainda falta (padrão do projeto: nada de dado inventado). */
export function Todo({ children }: { children: string }) {
  return (
    <span className="inline-flex rounded-md border border-dashed border-fg-dim px-3 py-1 font-label text-sm font-semibold text-fg-muted">
      {children}
    </span>
  )
}
