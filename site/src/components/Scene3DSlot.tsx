/**
 * Bloco reservado para a cena 3D (React Three Fiber + drei).
 * Por enquanto sem 3D e sem animação: só ocupa o espaço, com a mesma proporção que a cena vai ter,
 * para o layout não pular quando o <Canvas> entrar aqui.
 */
export function Scene3DSlot() {
  return (
    <div
      data-slot="scene-3d"
      role="img"
      aria-label="Espaço reservado para a cena 3D"
      className="flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-line bg-surface-2 p-8 text-center"
    >
      <span className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-fg-dim">Cena 3D</span>
      <span className="max-w-60 text-sm text-fg-muted">Bloco reservado para a cena em React Three Fiber.</span>
    </div>
  )
}
